import ProductNav from "../ProductNav";
import { HeartHandshake, Users, DollarSign, Clock } from "lucide-react";

export default function FuneralCoverPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-indigo-500/10 border border-indigo-300 flex items-center justify-center">
            <HeartHandshake className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Family Funeral Cover</h1>
            <p className="text-indigo-600 font-medium mt-1">
              Dignity and support during life’s toughest moments.
            </p>
          </div>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          Mikasi Funeral Cover provides fast financial support when your family needs it
          most. Our digital-first cover ensures payouts land directly in your Mikasi
          Wallet — no long forms, no delays, no stress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={Users}
            title="Cover up to 10 Family Members"
            desc="Flexible plans for parents, children, partners & extended family."
          />

          <Feature
            icon={DollarSign}
            title="Instant Payout"
            desc="Approved claims are paid out within 4 hours — guaranteed."
          />

          <Feature
            icon={Clock}
            title="No Waiting Period"
            desc="Your cover activates immediately upon joining."
          />

          <Feature
            icon={HeartHandshake}
            title="Affordable Premiums"
            desc="Starting from as little as R150 per month."
          />

        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-3 bg-indigo-500/10 rounded-lg w-fit mb-4">
        <Icon className="w-6 h-6 text-indigo-600" />
      </div>
      <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
      <p className="text-gray-600 text-sm mt-2">{desc}</p>
    </div>
  );
}
