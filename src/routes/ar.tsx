import { createFileRoute, redirect } from "@tanstack/react-router";

// Arabic is now the default language and lives at "/"; keep old /ar links working.
export const Route = createFileRoute("/ar")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
