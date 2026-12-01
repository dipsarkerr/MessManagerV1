import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/change_manager.html?raw";
import script from "@/screens/change_manager.js?raw";

export const Route = createFileRoute("/change-manager")({
  head: () => ({
    meta: [
      { title: "Change Manager — MessManager" },
      { name: "description", content: "Hand over mess management to another member." },
      { property: "og:title", content: "Change Manager — MessManager" },
      { property: "og:description", content: "Hand over mess management to another member." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChangeManagerPage,
});

function ChangeManagerPage() {
  return <AppShell path="/change-manager" main={html} script={script} />;
}
