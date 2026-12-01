import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/active_month_details.html?raw";
import script from "@/screens/active_month_details.js?raw";

export const Route = createFileRoute("/active-month")({
  head: () => ({
    meta: [
      { title: "Active Month Details — MessManager" },
      { name: "description", content: "Full hisab for the running month." },
      { property: "og:title", content: "Active Month Details — MessManager" },
      { property: "og:description", content: "Full hisab for the running month." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ActiveMonthDetailsPage,
});

function ActiveMonthDetailsPage() {
  return <AppShell path="/active-month" main={html} script={script} />;
}
