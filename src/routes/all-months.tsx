import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { enhanceAllMonths } from "@/screens/enhance";
import html from "@/screens/all_month_details.html?raw";
import script from "@/screens/all_month_details.js?raw";

export const Route = createFileRoute("/all-months")({
  head: () => ({
    meta: [
      { title: "All Month Details — MessManager" },
      { name: "description", content: "Archive of every closed mess month." },
      { property: "og:title", content: "All Month Details — MessManager" },
      { property: "og:description", content: "Archive of every closed mess month." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AllMonthDetailsPage,
});

function AllMonthDetailsPage() {
  return <AppShell path="/all-months" main={html} script={script} enhance={enhanceAllMonths} />;
}
