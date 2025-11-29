import ProductNav from "../ProductNav";
import { Sparkles, Gauge, DollarSign, ShieldCheck } from "lucide-react";

export default function LoanPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-yellow-500/10 border border-yellow-300 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Instant Loans</h1>
            <p className="text-yellow-600 font-medium mt-1">
              Fast credit designed for the working African.
            </p>
          </div>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          Access short-term credit based on your transaction history and financial
          behaviour. No paperwork, no long queues — just smart underwriting and instant
          payouts directly to your Mikasi Wallet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={Gauge}
            title="Instant Approval"
            desc="Smart algorithms approve your loan in 30 seconds."
          />

          <Feature
            icon={DollarSign}
            title="Flexible Repayments"
            desc="Repay weekly or monthly depending on your income cycle."
          />

          <Feature
            icon={ShieldCheck}
            title="Transparent Pricing"
            desc="No compound interest and no surprise charges."
          />

          <Feature
            icon={Sparkles}
            title="Build Credit Score"
            desc="Good repayment unlocks larger limits over time."
          />

        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-3 bg-yellow-500/10 rounded-lg w-fit mb-4">
        <Icon className="w-6 h-6 text-yellow-600" />
      </div>
      <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
      <p className="text-gray-600 text-sm mt-2">{desc}</p>
    </div>
  );
}
