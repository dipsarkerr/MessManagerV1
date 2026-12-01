import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/home_dashboard.html?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — MessManager" },
      { name: "description", content: "Mess balance, meal rate and today's meals at a glance." },
      { property: "og:title", content: "Dashboard — MessManager" },
      { property: "og:description", content: "Mess balance, meal rate and today's meals at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomeDashboardPage,
});

function HomeDashboardPage() {
  return <AppShell path="/" main={html} />;
}
