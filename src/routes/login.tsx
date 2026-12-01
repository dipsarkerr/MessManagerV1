import { createFileRoute } from "@tanstack/react-router";
import { Screen } from "@/components/Screen";
import html from "@/screens/login_auth.html?raw";
import script from "@/screens/login_auth.js?raw";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — MessManager" },
      { name: "description", content: "Sign in to your mess ledger." },
      { property: "og:title", content: "Sign In — MessManager" },
      { property: "og:description", content: "Sign in to your mess ledger." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginAuthPage,
});

function LoginAuthPage() {
  return <Screen html={html} script={script} />;
}
