import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ShowcaseClients,
  ShowcaseBanner,
  ShowcaseContact,
  ShowcaseFooter,
  ShowcaseHeader,
  ShowcaseHero,
  ShowcasePortfolio,
  ShowcaseProcess,
  ShowcaseServices,
} from "@/components/showcase";
import type { Language, SectionId } from "@/components/showcase/types";
import { useCMS, type SiteConfig } from "@/lib/cms";
import { absoluteSiteAsset, canonicalUrl } from "@/lib/seo";
import { loadSiteConfig } from "@/lib/cms-loader";
import { getInternationalPhoneNumber, getWhatsAppHref } from "@/lib/whatsapp";
import homeLogo from "@/assets/logo.png";
import homeSocialImage from "@/assets/Websites & Applications Tech Workspace.png";

const HOME_SEO = {
  en: {
    title: "Fusion X.tech | Websites, Apps & ERP Software in Egypt",
    description:
      "Fusion X.tech builds fast websites, web apps, custom software and ERP systems for growing businesses in Egypt and the Gulf. Contact us to discuss your project.",
  },
  ar: {
    title: "شركة برمجة في مصر وحلول ERP | Fusion X.tech",
    description:
      "Fusion X.tech شركة برمجة في مصر تطور مواقع وتطبيقات وبرمجيات مخصصة، وتقدم نظام ERP لإدارة المبيعات والمخازن والمشتريات والمالية والفروع.",
  },
} as const;

export function getHomeRouteHead(siteConfig: SiteConfig | undefined, language: Language) {
  const pageUrl = canonicalUrl(language === "ar" ? "/" : "/en");
  const title = HOME_SEO[language].title;
  const description = HOME_SEO[language].description;
  const logo = absoluteSiteAsset(homeLogo);
  const socialImage = absoluteSiteAsset(homeSocialImage);
  const phone = getInternationalPhoneNumber(siteConfig?.contact.phone ?? "");
  const whatsappUrl = siteConfig?.contact.whatsapp
    ? getWhatsAppHref(siteConfig.contact.whatsapp)
    : null;

  return {
    links: [
      { rel: "canonical", href: pageUrl },
      { rel: "alternate", hrefLang: "ar", href: canonicalUrl("/") },
      { rel: "alternate", hrefLang: "en", href: canonicalUrl("/en") },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("/") },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:locale", content: language === "ar" ? "ar_EG" : "en_EG" },
      { property: "og:image", content: socialImage },
      { property: "og:image:alt", content: "Fusion X.tech websites and applications" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Fusion X.tech",
          alternateName: ["Fusion Teck", "Fusion.teck"],
          url: pageUrl,
          inLanguage: language,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Fusion X.tech",
          alternateName: ["Fusion Teck", "Fusion.teck"],
          url: canonicalUrl("/"),
          email: siteConfig?.contact.email || undefined,
          logo,
          description,
          telephone: phone || undefined,
          contactPoint:
            phone || whatsappUrl
              ? {
                  "@type": "ContactPoint",
                  telephone: phone || undefined,
                  url: whatsappUrl || undefined,
                  contactType: "sales",
                  availableLanguage: ["Arabic", "English"],
                }
              : undefined,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Cairo",
            addressCountry: "EG",
          },
          areaServed: [
            { "@type": "Country", name: "Egypt" },
            { "@type": "Country", name: "Saudi Arabia" },
            { "@type": "Country", name: "United Arab Emirates" },
          ],
        }),
      },
    ],
  };
}

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => ({ siteConfig: await loadSiteConfig() }),
  head: ({ loaderData }) => getHomeRouteHead(loaderData?.siteConfig, "ar"),
});

function Index() {
  return <HomeShowcase initialLanguage="ar" />;
}

export function HomeShowcase({ initialLanguage }: { initialLanguage: Language }) {
  const { config, ready } = useCMS();
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const ar = language === "ar";

  useEffect(() => {
    let nextDarkMode = true;
    try {
      nextDarkMode = localStorage.getItem("fusionxtech-theme") !== "light";
    } catch {
      // Continue with the default theme if browser storage is unavailable.
    }
    document.documentElement.classList.toggle("dark", nextDarkMode);
    setDarkMode(nextDarkMode);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    return () => document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = ar ? "rtl" : "ltr";
  }, [language, ar]);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    try {
      localStorage.setItem("fusionxtech-theme", next ? "dark" : "light");
    } catch {
      // The switch still works without storage.
    }
  };

  const goTo = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    setActiveSection(id);
  };

  if (!ready)
    return (
      <div className="cms-load-gate" role="status">
        <strong className="cms-load-brand">FX</strong>
        <span className="cms-load-spinner" aria-hidden="true" />
      </div>
    );

  return (
    <div className="site" dir={ar ? "rtl" : "ltr"}>
      <ShowcaseHeader
        language={language}
        darkMode={darkMode}
        activeSection={activeSection}
        onNavigate={goTo}
        onToggleTheme={toggleTheme}
        onLanguageChange={() => {
          const next = ar ? "en" : "ar";
          setLanguage(next);
          try {
            localStorage.setItem("fusionxtech-language", next);
          } catch {
            // The switch still works without storage.
          }
          window.location.assign(next === "ar" ? "/" : "/en");
        }}
      />
      <main>
        <ShowcaseHero language={language} />
        {ready && config.sections.services && <ShowcaseServices language={language} />}
        {ready && config.sections.portfolio && <ShowcasePortfolio language={language} />}
        {ready && config.sections.clients && <ShowcaseClients language={language} />}
        {ready && config.sections.process && <ShowcaseProcess language={language} />}
        {ready && config.sections.banner && <ShowcaseBanner language={language} />}
        {ready && config.sections.contact && <ShowcaseContact language={language} />}
      </main>
      <ShowcaseFooter
        language={language}
        logo={darkMode ? config.brand.whiteLogo : config.brand.logo}
        onBackToTop={() => goTo("home")}
      />
    </div>
  );
}
