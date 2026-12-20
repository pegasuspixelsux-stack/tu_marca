import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Poppins } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { Providers } from "@/components/Providers";
import { seo, siteUrl } from "@/data/seo";
import { chromeVars } from "@/data/theme";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-poppins" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-dm" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: seo.title, template: `%s | ${seo.siteName}` },
  description: seo.description,
  applicationName: seo.siteName,
  keywords: seo.keywords,
  authors: [{ name: seo.siteName }],
  creator: seo.siteName,
  publisher: seo.siteName,
  category: "shopping",
  alternates: { canonical: "/", languages: { [seo.language]: "/" } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: seo.locale,
    siteName: seo.siteName,
    url: "/",
    title: seo.title,
    description: seo.description,
    images: [seo.image],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [{ url: seo.image.url, alt: seo.image.alt }],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl()}/#website`,
      url: siteUrl(),
      name: seo.siteName,
      description: seo.description,
      inLanguage: seo.language,
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${siteUrl()}/catalogo?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl()}/#app`,
      name: seo.siteName,
      description: seo.description,
      url: siteUrl(),
      image: `${siteUrl()}${seo.image.url}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: seo.language,
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-UY" style={chromeVars} data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable} ${dmSans.variable} antialiased`}>
      <body className="font-body">
        <script
          type="application/ld+json"
          // Datos estructurados para buscadores: el sitio, el buscador del catálogo y el comercio.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
