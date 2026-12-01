import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/mess_members.html?raw";
import script from "@/screens/mess_members.js?raw";

export const Route = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Mess Members — MessManager" },
      { name: "description", content: "Directory of residents and new member enrolment." },
      { property: "og:title", content: "Mess Members — MessManager" },
      { property: "og:description", content: "Directory of residents and new member enrolment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MessMembersPage,
});

function MessMembersPage() {
  return <AppShell path="/members" main={html} script={script} />;
}
