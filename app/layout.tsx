import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ConvexClientProvider } from "./ConvexClientProvider";
import "../style.css";

export const metadata: Metadata = {
  title: "SayByMe — Small things... Big emotions...",
  description: "Create personalized romantic proposals with interactive love letters, memories photo deck, and heart fireworks.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Dancing+Script:wght@600;700&family=Itim&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Quicksand:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" href="/images/logo.png" as="image" type="image/png" />
        <link rel="preload" href="/audio/bgm.m4a" as="audio" type="audio/mp4" />
        <link rel="preload" href="/audio/bgm.m4a" as="fetch" crossOrigin="anonymous" />
        <Script src="/meta-pixel.js" strategy="beforeInteractive" />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=5424056837820771&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
