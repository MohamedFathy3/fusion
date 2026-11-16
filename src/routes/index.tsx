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
import { useCMS } from "@/lib/cms";
import { absoluteSiteAsset, canonicalUrl } from "@/lib/seo";
import { loadSiteConfig } from "@/lib/cms-loader";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => ({ siteConfig: await loadSiteConfig() }),
  head: ({ loaderData }) => {
    const title = "Fusion X.tech | Websites, Apps & ERP Software in Egypt";
    const description =
      "Fusion X.tech builds fast websites, web apps, custom software and ERP systems for growing businesses in Egypt and the Gulf. Contact us to discuss your project.";
    const logo = absoluteSiteAsset(loaderData?.siteConfig.brand.logo ?? "");
    const phone = loaderData?.siteConfig.contact.phone;
    const whatsapp = loaderData?.siteConfig.contact.whatsapp;
    const whatsappUrl = whatsapp ? getWhatsAppHref(whatsapp) : null;

    return {
      links: [{ rel: "canonical", href: canonicalUrl("/") }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/") },
        { property: "og:locale", content: "en_EG" },
        { property: "og:image", content: logo },
        { property: "og:image:alt", content: "Fusion X.tech logo" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: logo },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Fusion X.tech",
            url: canonicalUrl("/"),
            inLanguage: ["ar", "en"],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Fusion X.tech",
            url: canonicalUrl("/"),
            email: loaderData?.siteConfig.contact.email || undefined,
            logo,
            description,
            telephone: phone || undefined,
            contactPoint: phone || whatsappUrl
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
            areaServed: { "@type": "Country", name: "Egypt" },
          }),
        },
      ],
    };
  },
});

function Index() {
  const { config, ready } = useCMS();
  const [language, setLanguage] = useState<Language>("en");
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const ar = language === "ar";

  useEffect(() => {
    let nextDarkMode = true;
    let nextLanguage: Language = "en";
    try {
      nextDarkMode = localStorage.getItem("fusionxtech-theme") !== "light";
      nextLanguage = localStorage.getItem("fusionxtech-language") === "ar" ? "ar" : "en";
    } catch {
      // Continue with English and light mode if browser storage is unavailable.
    }
    document.documentElement.classList.toggle("dark", nextDarkMode);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
    setDarkMode(nextDarkMode);
    setLanguage(nextLanguage);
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
