import crypto from "node:crypto";

type Region = { region: string; accessKey: string; secretKey: string };

function hmac(key: Buffer, data: string) {
  return crypto.createHmac("sha256", key).update(data).digest();
}

function sha256(data: string) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function sign(method: string, path: string, body: string, r: Region, partnerTag: string) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/\.\d{3}Z$/, "Z").replace(/[-:]/g, "").slice(0, 8) + "T" + now.toISOString().slice(11, 19) + "Z";
  const dateStamp = amzDate.slice(0, 8);
  const service = "ProductAdvertisingAPI";
  const host = process.env.PAAPI_HOST || "webservices.amazon.in";

  const kDate = hmac(Buffer.from(`AWS4${r.secretKey}`, "utf-8"), dateStamp);
  const kRegion = hmac(kDate, r.region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, "aws4_request");

  const payloadHash = sha256(body);
  const canonicalUri = `/paapi5/${path}`;
  const canonicalQuerystring = "";
  const canonicalHeaders = `content-encoding:amz-1.0\ncontent-type:application/json; charset=utf-8\nhost:${host}\nx-amz-date:${amzDate}\nx-amz-target:com.amazon.paapi5.v1.ProductAdvertisingAPIv1.${method}\n`;
  const signedHeaders = "content-encoding;content-type;host;x-amz-date;x-amz-target";
  const canonicalRequest = `${method}\n${canonicalUri}\n${canonicalQuerystring}\n${canonicalHeaders}\n${signedHeaders}\n${payloadHash}`;
  const algorithm = "AWS4-HMAC-SHA256";
  const credentialScope = `${dateStamp}/${r.region}/${service}/aws4_request`;
  const stringToSign = `${algorithm}\n${amzDate}\n${credentialScope}\n${sha256(canonicalRequest)}`;
  const signature = crypto.createHmac("sha256", kSigning).update(stringToSign).digest("hex");
  const authorization = `${algorithm} Credential=${r.accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return {
    headers: {
      "content-encoding": "amz-1.0",
      "content-type": "application/json; charset=utf-8",
      "host": host,
      "x-amz-date": amzDate,
      "x-amz-target": `com.amazon.paapi5.v1.ProductAdvertisingAPIv1.${method}`,
      Authorization: authorization,
    },
  };
}

export async function paapiRequest<T>(method: string, path: string, body: unknown): Promise<T> {
  const region: Region = {
    region: process.env.PAAPI_REGION || "eu-west-1",
    accessKey: process.env.PAAPI_ACCESS_KEY || "",
    secretKey: process.env.PAAPI_SECRET_KEY || "",
  };
  const partnerTag = process.env.PAAPI_PARTNER_TAG || "";
  const host = process.env.PAAPI_HOST || "webservices.amazon.in";

  if (!region.accessKey || !region.secretKey || !partnerTag) {
    throw new Error("Missing PA-API credentials");
  }

  const bodyStr = JSON.stringify(body);
  const { headers } = sign(method, path, bodyStr, region, partnerTag);

  const url = `https://${process.env.PAAPI_HOST || "webservices.amazon.in"}/paapi5/${path}`;
  const response = await fetch(url, {
    method: "POST",
    headers: headers as Record<string, string>,
    body: bodyStr,
    next: { revalidate: 0 },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`PA-API ${response.status}: ${text}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchDealsForCategory(categorySlug: string) {
  const body = {
    PartnerTag: process.env.PAAPI_PARTNER_TAG,
    Marketplace: "www.amazon.in",
    SearchIndex: categorySlug === "under-999" ? "All" : categorySlug,
    ItemCount: 10,
    Resources: ["ItemInfo.Title", "Images.Primary.Large", "Images.Variants.Large", "Offers.Listings.Price", "Offers.Listings.Price.Savings", "DetailPageURL"],
    Availability: "Available",
    MinDiscountPercent: 20,
  };

  const result = await paapiRequest<any>("SearchItems", "getitems", {
    ...body,
    PartnerType: "Associates",
  });

  return result.ItemsResult?.Items ?? [];
}

export function mapPaapiItemToProduct(item: any, categorySlug: string) {
  const asin = item.ASIN;
  const title = item.ItemInfo?.Title?.DisplayValue || "";
  const image = item.Images?.Primary?.Large?.URL || "";
  const images = [image, item.Images?.Variants?.[0]?.Large?.URL].filter(Boolean);
  const listing = item.Offers?.Listings?.[0];
  const amount = Number(listing?.Price?.Amount ?? 0);
  const savings = Number(listing?.Price?.Savings?.Percentage ?? 0);
  const url = item.DetailPageURL || `https://www.amazon.in/dp/${asin}?tag=${process.env.PAAPI_PARTNER_TAG}`;

  return {
    id: `prod_${asin}`,
    title,
    imageUrls: (images.length > 1 ? [images[0], images[1]] : [image]) as [string] | [string, string],
    affiliateLink: url,
    discountPercent: savings,
    category: categorySlug,
    shortDescription: "",
    description: "",
    price: { amount, currency: "INR" },
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    status: "pending_review" as const,
    fetchedAt: new Date().toISOString(),
    sourceId: asin,
  };
}
