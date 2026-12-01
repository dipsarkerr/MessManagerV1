import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { enhanceProfile } from "@/screens/enhance";
import html from "@/screens/profile_account.html?raw";
import script from "@/screens/profile_account.js?raw";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & Account — MessManager" },
      { name: "description", content: "Your profile, contact details and mess role." },
      { property: "og:title", content: "Profile & Account — MessManager" },
      { property: "og:description", content: "Your profile, contact details and mess role." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProfileAccountPage,
});

function ProfileAccountPage() {
  return <AppShell path="/profile" main={html} script={script} enhance={enhanceProfile} />;
}
