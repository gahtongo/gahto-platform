import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate Preview | GAHTO",
  robots: { index: false, follow: false },
};

export default function DonatePreviewLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
