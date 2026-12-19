import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { Providers } from "@/components/Providers";
import { chromeVars } from "@/data/theme";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-poppins" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Supermercado Demo | Tu súper de barrio, a domicilio",
  description:
    "Frutas, lácteos, panadería, bebidas, carnicería y almacén con envío en el día. Sitio de demostración.",
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-UY" style={chromeVars} data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="font-body">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
