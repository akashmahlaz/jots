import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AdvancedNavbar } from "@/components/AdvancedNavbar";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Punjab Tech - Professional Websites in 1 Week",
  description: "Free Domain, Free Logo, Free Mockup Design in one hour, 1 Week Launch Time, 24/7 Support. Get your professional website, mobile app, SEO & digital marketing handled by experts. Free domain, 1-hour mockup, 24/7 support included. Websites Launched in 1 Week with 99.99% Uptime SLA and Enterprise Security create apps ",
  metadataBase: new URL("https://punjabtech.online"),
  openGraph: {
    title: "Punjab Tech - Professional Websites in 1 Week",
    description: "Free Domain, Free Logo, Free Mockup Design in one hour, 1 Week Launch Time, 24/7 Support. Get your professional website, mobile app, SEO & digital marketing handled by experts. Free domain, 1-hour mockup, 24/7 support included. Websites Launched in 1 Week with 99.99% Uptime SLA and Enterprise Security create a website in 1 Week",
    images: ["https://punjabtech.online/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Punjab Tech - Professional Websites in 1 Week",
    description: "Free Domain, Free Logo, Free Mockup Design in one hour, 1 Week Launch Time, 24/7 Support. Get your professional website, mobile app, SEO & digital marketing handled by experts. Free domain, 1-hour mockup, 24/7 support included. Websites Launched in 1 Week with 99.99% Uptime SLA and Enterprise Security create a website in 1 Week",
    images: ["https://punjabtech.online/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <style>{`
html {
  font-family: ${inter.style.fontFamily};
  --font-sans: ${inter.variable};
  --font-serif: ${playfair.variable};
}
        `}</style>
      </head>
      <body className="font-sans antialiased">
        <SessionProvider>
          <ThemeProvider>
            <AdvancedNavbar />
            {children}
            <Footer/>
            <Toaster position="top-center" richColors closeButton />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
