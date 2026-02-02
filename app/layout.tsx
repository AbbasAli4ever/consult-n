import type { Metadata } from "next";
import "../tailwind.css";
import { HeaderSection } from "../src/screens/HomePage/sections/HeaderSection";
import { FooterSection } from "../src/screens/HomePage/sections/FooterSection";

export const metadata: Metadata = {
  title: "Prime Point Consulting",
  description: "Financial consulting and debt management services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Jost:500,400,600|Plus+Jakarta+Sans:400|Inter:700,400"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="bg-white w-full relative min-h-screen flex flex-col">
          <HeaderSection />
          <main className="flex-1">{children}</main>
          <FooterSection />
        </div>
      </body>
    </html>
  );
}
