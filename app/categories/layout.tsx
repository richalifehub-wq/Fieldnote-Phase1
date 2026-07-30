import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Categories | Fieldnote",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
