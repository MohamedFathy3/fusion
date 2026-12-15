import { createFileRoute } from "@tanstack/react-router";
import { HomeShowcase, getHomeRouteHead } from "@/routes/index";
import { loadSiteConfig } from "@/lib/cms-loader";

export const Route = createFileRoute("/en")({
  component: EnglishHome,
  loader: async () => ({ siteConfig: await loadSiteConfig() }),
  head: ({ loaderData }) => getHomeRouteHead(loaderData?.siteConfig, "en"),
});

function EnglishHome() {
  return <HomeShowcase initialLanguage="en" />;
}
