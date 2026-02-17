import type { Metadata } from "next";
import { Jockey_One, Besley, Barlow } from "next/font/google";
import "./globals.css";

const jockeyOne = Jockey_One({
  weight: "400",
  variable: "--font-jockey-one",
  subsets: ["latin"],
  display: "swap",
});

const besley = Besley({
  weight: ["400", "600", "700"],
  variable: "--font-besley",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Fearless Valentine | SEMO",
  description:
    "A Fearless Valentine's Salutation for Nikki — Southeast Missouri State University",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jockeyOne.variable} ${besley.variable} ${barlow.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
