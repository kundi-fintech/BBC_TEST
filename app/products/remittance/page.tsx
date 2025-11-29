import ProductNav from "../ProductNav";
import { Send, Globe, ShieldCheck } from "lucide-react";

export default function RemittancePage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-emerald-500/10 border border-emerald-300 flex items-center justify-center">
            <Send className="w-8 h-8 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Instant Remittance</h1>
            <p className="text-emerald-700 font-medium mt-1">
              Move money across borders in seconds.
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          Mikasi Remittance gives you fast, low-cost, hassle-free money transfers between
          South Africa, Zimbabwe, and the rest of Africa. No queues, no agents, no delays —
          your money arrives instantly in mobile money wallets or bank accounts.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={Globe}
            title="Instant Settlement"
            desc="Direct settlement rails ensure funds land in seconds, not days."
          />

          <Feature
            icon={ShieldCheck}
            title="Secure & Regulated"
            desc="We use bank-grade encryption and operate on fully compliant financial rails."
          />

          <Feature
            icon={Send}
            title="Low Fees"
            desc="Transparent pricing with zero hidden charges or surprise deductions."
          />

          <Feature
            icon={Globe}
            title="Multiple Payout Options"
            desc="Send to mobile money, bank accounts, USD cash-out agents and more."
          />

        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-3 bg-emerald-500/10 rounded-lg w-fit mb-4">
        <Icon className="w-6 h-6 text-emerald-600" />
      </div>
      <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
      <p className="text-gray-600 text-sm mt-2">{desc}</p>
    </div>
  );
}
