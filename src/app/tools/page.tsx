import type { Metadata } from "next";
import ToolsPageClient from "./ToolsPageClient";

const BASE_URL = "https://sprayfoaminsulationtelluride.com";

export const metadata: Metadata = {
  title: "Insulation Tools & ROI Calculator",
  description:
    "Calculate your insulation ROI and thermal savings. Estimate heat retention, annual energy savings, and the right spray foam depth for your Telluride mountain home.",
  keywords: [
    "insulation ROI calculator Telluride",
    "spray foam R-value calculator",
    "attic insulation savings calculator",
    "thermal efficiency calculator Colorado",
  ],
  openGraph: {
    title: "Insulation Tools & Calculator | Telluride Thermal",
    description:
      "Calculate your insulation ROI, heat retention, and energy savings for your Telluride mountain home.",
  },
  alternates: {
    canonical: `${BASE_URL}/tools`,
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/tools` },
  ],
};

const webAppLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${BASE_URL}/tools#calculator`,
  name: "Insulation ROI Calculator",
  description:
    "Estimate heat retention, annual energy savings, and spray foam depth for Telluride mountain homes.",
  url: `${BASE_URL}/tools`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web Browser",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  provider: {
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#business`,
    name: "Telluride Thermal",
  },
};

export default function ToolsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }}
      />
      <ToolsPageClient />
    </>
  );
}
