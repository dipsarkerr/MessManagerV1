import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/mess_settings.html?raw";
import script from "@/screens/mess_settings.js?raw";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Mess Settings — MessManager" },
      { name: "description", content: "Meal cut-offs, rates and mess rules." },
      { property: "og:title", content: "Mess Settings — MessManager" },
      { property: "og:description", content: "Meal cut-offs, rates and mess rules." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MessSettingsPage,
});

function MessSettingsPage() {
  return <AppShell path="/settings" main={html} script={script} />;
}
