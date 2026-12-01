import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import html from "@/screens/add_deposit.html?raw";
import script from "@/screens/add_deposit.js?raw";

export const Route = createFileRoute("/add-deposit")({
  head: () => ({
    meta: [
      { title: "Add Deposit — MessManager" },
      { name: "description", content: "Record member deposits and review the deposit ledger." },
      { property: "og:title", content: "Add Deposit — MessManager" },
      { property: "og:description", content: "Record member deposits and review the deposit ledger." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AddDepositPage,
});

function AddDepositPage() {
  return <AppShell path="/add-deposit" main={html} script={script} />;
}
