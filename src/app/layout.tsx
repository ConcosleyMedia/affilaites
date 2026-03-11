import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NichePay — Monetize Your Social Media | Creator Partner Program",
  description:
    "Set it up once, get paid forever. Earn 50% commission on every subscription. One link in your bio, passive income every month.",
  metadataBase: new URL("https://nichepay.org"),
  openGraph: {
    title: "NichePay — Monetize Your Social Media",
    description:
      "Earn 50% commission. One link in your bio. Passive income every month. Zero effort.",
    url: "https://nichepay.org",
    siteName: "NichePay",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NichePay — Monetize Your Social Media",
    description:
      "Earn 50% commission. One link in your bio. Passive income every month.",
    images: ["/og-image.png"],
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
