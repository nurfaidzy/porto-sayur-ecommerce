import { products, sellerOf } from "@/lib/catalog";
import { site } from "@/lib/site";

// GANTI domain saat produksi.
const base = "https://pasar-pagi.example";

export function StructuredData({ faq }: { faq: { q: string; a: string }[] }) {
  const graph = [
    {
      "@type": "GroceryStore",
      "@id": `${base}/#store`,
      name: site.name,
      url: base,
      image: `${base}/og.jpg`,
      priceRange: "Rp5.000–Rp15.000",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Sleman" },
        { "@type": "AdministrativeArea", name: "Yogyakarta" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "05:00",
          closes: "15:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Sayur harian",
        itemListElement: products.map((product) => ({
          "@type": "Offer",
          price: product.flash?.price ?? product.price,
          priceCurrency: "IDR",
          itemOffered: {
            "@type": "Product",
            name: product.name,
            image: `${base}${product.image}`,
            brand: { "@type": "Brand", name: sellerOf(product).name },
            description: `${product.note}. ${product.unit}.`,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${base}/#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  // Escape "<" so no FAQ/product string can close the script tag early.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
    /</g,
    "\\u003c",
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
