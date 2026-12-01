import { createFileRoute } from "@tanstack/react-router";
import { Screen } from "@/components/Screen";
import { enhanceOnboarding } from "@/screens/enhance";
import html from "@/screens/mess_onboarding.html?raw";
import script from "@/screens/mess_onboarding.js?raw";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Get Started — MessManager" },
      { name: "description", content: "Create a new mess or join one with a code." },
      { property: "og:title", content: "Get Started — MessManager" },
      { property: "og:description", content: "Create a new mess or join one with a code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MessOnboardingPage,
});

function MessOnboardingPage() {
  return <Screen html={html} script={script} enhance={enhanceOnboarding} />;
}
