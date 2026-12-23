import type { Metadata } from "next";
import "./globals.css";
import InterfaceEffects from "@/components/InterfaceEffects";

export const metadata: Metadata = {
  title: "Aash Meds",
  description: "Your medicines, tracked from shelf to door.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <InterfaceEffects />
        {children}
      </body>
    </html>
  );
}
