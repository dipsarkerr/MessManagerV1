import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/add_meal.html?raw";
import script from "@/screens/add_meal.js?raw";

export const Route = createFileRoute("/add-meal")({
  head: () => ({
    meta: [
      { title: "Add Meal — MessManager" },
      { name: "description", content: "Log daily breakfast, lunch and dinner counts for every member." },
      { property: "og:title", content: "Add Meal — MessManager" },
      { property: "og:description", content: "Log daily breakfast, lunch and dinner counts for every member." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AddMealPage,
});

function AddMealPage() {
  return <AppShell path="/add-meal" main={html} script={script} />;
}
