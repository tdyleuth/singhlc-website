import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Singh Legal Counsel, APC | Advising. Advocating. Achieving Justice.",
  description:
    "Singh Legal Counsel, APC is a Southern California law firm led by Charanjit \"CJ\" Singh, providing strategic legal counsel and zealous advocacy.",
  metadataBase: new URL("https://singhlc.com"),
  openGraph: {
    title: "Singh Legal Counsel, APC",
    description:
      "Advising. Advocating. Achieving Justice. A Southern California law firm.",
    url: "https://singhlc.com",
    siteName: "Singh Legal Counsel, APC",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[color:var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
