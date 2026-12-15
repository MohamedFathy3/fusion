import { createFileRoute } from "@tanstack/react-router";
import { OrderPage } from "@/components/order/order-page";
import { loadSiteConfig } from "@/lib/cms-loader";
import { getOrderRouteHead } from "@/lib/order-seo";

export const Route = createFileRoute("/ar_/order")({
  component: () => <OrderPage initialLanguage="ar" />,
  loader: async () => ({ siteConfig: await loadSiteConfig() }),
  head: () => getOrderRouteHead("ar"),
});
