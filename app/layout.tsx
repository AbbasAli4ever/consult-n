import type { Metadata } from "next";
import "../tailwind.css";
import { HeaderSection } from "../src/screens/HomePage/sections/HeaderSection";
import { FooterSection } from "../src/screens/HomePage/sections/FooterSection";

export const metadata: Metadata = {
  title: "Prime Point Consulting",
  description: "Financial consulting and debt management services",
  icons: {
    icon: "/navlogo.svg",
  },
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
          href="https://fonts.googleapis.com/css2?family=Jost:wght@100;200;300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400&family=Inter:wght@400;700&display=swap"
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
