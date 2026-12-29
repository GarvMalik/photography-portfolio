import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { LenisProvider } from "@/components/ui/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Garv Malik | Photography", template: "%s | Garv Malik" },
  description: "Photographs by Garv Malik, taken mostly in Finland, Spain and India.",
  openGraph: {
    title: "Garv Malik | Photography", type: "website", siteName: "Garv Malik | Photography",
    description: "Photographs by Garv Malik, taken mostly in Finland, Spain and India.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Street lamps glowing over a snow-covered forest path" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
