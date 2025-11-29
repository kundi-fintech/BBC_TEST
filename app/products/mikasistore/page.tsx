import ProductNav from "../ProductNav";
import { TrendingUp, PiggyBank, ShieldCheck } from "lucide-react";

export default function MikasiSavePage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-emerald-500/10 border border-emerald-300 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">MikasiSave</h1>
            <p className="text-emerald-600 font-medium mt-1">
              Automated savings built for real life.
            </p>
          </div>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          MikasiSave helps you build wealth slowly and consistently. Create multiple
          “pockets”, set automatic contributions, and watch your money grow safely with
          predictable returns.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={PiggyBank}
            title="Automated Savings"
            desc="Save weekly, monthly or round-up spare change into saving pockets."
          />

          <Feature
            icon={TrendingUp}
            title="Guaranteed Returns"
            desc="Earn stable returns higher than traditional bank savings."
          />

          <Feature
            icon={ShieldCheck}
            title="Safe & Secure"
            desc="Protected funds with compliant financial custody partners."
          />

          <Feature
            icon={PiggyBank}
            title="Multiple Pockets"
            desc="Create goals: school fees, emergencies, investments and more."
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
