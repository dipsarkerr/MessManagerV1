import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { enhanceMealPolls } from "@/screens/enhance";
import html from "@/screens/meal_polls.html?raw";
import script from "@/screens/meal_polls.js?raw";

export const Route = createFileRoute("/meal-polls")({
  head: () => ({
    meta: [
      { title: "Meal Polls — MessManager" },
      { name: "description", content: "Vote on special meals and create new polls." },
      { property: "og:title", content: "Meal Polls — MessManager" },
      { property: "og:description", content: "Vote on special meals and create new polls." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MealPollsPage,
});

function MealPollsPage() {
  return <AppShell path="/meal-polls" main={html} script={script} enhance={enhanceMealPolls} />;
}
