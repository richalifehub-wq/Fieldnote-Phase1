import { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search Deals | Fieldnote",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
