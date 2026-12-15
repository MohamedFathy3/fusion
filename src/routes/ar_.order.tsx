import { createFileRoute, redirect } from "@tanstack/react-router";

// Arabic is now the default language and lives at "/order"; keep old links working.
export const Route = createFileRoute("/ar_/order")({
  beforeLoad: () => {
    throw redirect({ to: "/order", statusCode: 301 });
  },
});
