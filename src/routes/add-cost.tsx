import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/add_cost.html?raw";
import script from "@/screens/add_cost.js?raw";

export const Route = createFileRoute("/add-cost")({
  head: () => ({
    meta: [
      { title: "Add Cost — MessManager" },
      { name: "description", content: "Record bazaar and shared utility costs." },
      { property: "og:title", content: "Add Cost — MessManager" },
      { property: "og:description", content: "Record bazaar and shared utility costs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AddCostPage,
});

function AddCostPage() {
  return <AppShell path="/add-cost" main={html} script={script} />;
}
