import type { Language } from "@/components/showcase/types";
import homeSocialImage from "@/assets/Websites & Applications Tech Workspace.png";
import { ORDER_FAQS, ORDER_SEO, ORDER_SERVICES } from "@/lib/order-config";
import { absoluteSiteAsset, canonicalUrl } from "@/lib/seo";

export function getOrderRouteHead(language: Language) {
  const path = language === "ar" ? "/order" : "/en/order";
  const pageUrl = canonicalUrl(path);
  const { title, description } = ORDER_SEO[language];
  const image = absoluteSiteAsset(homeSocialImage);
  const home = canonicalUrl(language === "ar" ? "/" : "/en");

  return {
    links: [
      { rel: "canonical", href: pageUrl },
      { rel: "alternate", hrefLang: "ar", href: canonicalUrl("/order") },
      { rel: "alternate", hrefLang: "en", href: canonicalUrl("/en/order") },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("/order") },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:locale", content: language === "ar" ? "ar_EG" : "en_EG" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "Fusion X.tech" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: title,
              description,
              inLanguage: language,
              isPartOf: { "@type": "WebSite", name: "Fusion X.tech", url: canonicalUrl("/") },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Fusion X.tech", item: home },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: language === "ar" ? "اطلب خدمتك" : "Order a service",
                  item: pageUrl,
                },
              ],
            },
            {
              "@type": "Service",
              name:
                language === "ar"
                  ? "خدمات البرمجة والتسويق الإلكتروني"
                  : "Software and digital marketing services",
              provider: { "@type": "Organization", name: "Fusion X.tech", url: canonicalUrl("/") },
              areaServed: { "@type": "Country", name: "Egypt" },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: language === "ar" ? "الخدمات" : "Services",
                itemListElement: ORDER_SERVICES.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: service.title[language],
                    description: service.short[language],
                  },
                })),
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: ORDER_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.q[language],
                acceptedAnswer: { "@type": "Answer", text: faq.a[language] },
              })),
            },
          ],
        }),
      },
    ],
  };
}
