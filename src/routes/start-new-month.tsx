import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/start_new_month.html?raw";
import script from "@/screens/start_new_month.js?raw";

export const Route = createFileRoute("/start-new-month")({
  head: () => ({
    meta: [
      { title: "Start New Month — MessManager" },
      { name: "description", content: "Close the current cycle and start a new month." },
      { property: "og:title", content: "Start New Month — MessManager" },
      { property: "og:description", content: "Close the current cycle and start a new month." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StartNewMonthPage,
});

function StartNewMonthPage() {
  return <AppShell path="/start-new-month" main={html} script={script} />;
}
