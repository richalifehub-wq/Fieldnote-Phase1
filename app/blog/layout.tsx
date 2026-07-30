import { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  ...SITE.defaultMeta,
  title: "Blog | Fieldnote",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
