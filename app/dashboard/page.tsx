import Link from "next/link";
import { redirect } from "next/navigation";

import { getUserBalances } from "@/lib/db/balances";
import { createServerClient } from "@/lib/supabaseClient";

function formatCurrency(amount: number, currency: "ZAR" | "USDC") {
  return new Intl.NumberFormat("en-ZA", {
    style: currency === "USDC" ? "currency" : "currency",
    currency: currency === "USDC" ? "USD" : "ZAR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const balances = await getUserBalances(user.id);

  const balanceCards = [
    { label: "ZAR balance", asset: "ZAR" as const, value: balances.ZAR },
    { label: "USDC balance", asset: "USDC" as const, value: balances.USDC },
  ];

  const actions = [
    { href: "/dashboard/deposit", label: "Deposit funds" },
    { href: "/dashboard/convert", label: "Convert currency" },
    { href: "/dashboard/send", label: "Send money" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        <header>
          <p className="text-sm text-gray-500">Welcome back</p>
          <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
        </header>

        <section className="grid gap-4 sm:grid-cols-2">
          {balanceCards.map((card) => (
            <div
              key={card.asset}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
            >
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {formatCurrency(card.value, card.asset)}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            Quick actions
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {actions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center justify-center rounded-md border border-blue-600 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                {action.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
