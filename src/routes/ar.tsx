import { createFileRoute } from "@tanstack/react-router";
import { HomeShowcase, getHomeRouteHead } from "@/routes/index";
import { loadSiteConfig } from "@/lib/cms-loader";

export const Route = createFileRoute("/ar")({
  component: ArabicHome,
  loader: async () => ({ siteConfig: await loadSiteConfig() }),
  head: ({ loaderData }) => getHomeRouteHead(loaderData?.siteConfig, "ar"),
});

function ArabicHome() {
  return <HomeShowcase initialLanguage="ar" />;
}
