import ProductNav from "../ProductNav";
import { CreditCard, Globe, Lock } from "lucide-react";

export default function CardPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-blue-500/10 border border-blue-300 flex items-center justify-center">
            <CreditCard className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">The Mikasi Card</h1>
            <p className="text-blue-600 font-medium mt-1">
              A global card for everyday use.
            </p>
          </div>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          Your Mikasi Card works everywhere Visa is accepted — online or in-person.
          Load funds instantly, spend in any currency, and enjoy low fees designed
          for African users at home and abroad.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={Globe}
            title="Global Acceptance"
            desc="Shop worldwide online or in-store at millions of Visa merchants."
          />

          <Feature
            icon={Lock}
            title="Advanced Security"
            desc="Biometric card controls, instant freeze/unfreeze and fraud protection."
          />

          <Feature
            icon={CreditCard}
            title="Instant Load"
            desc="Load your card from your Mikasi wallet in seconds."
          />

          <Feature
            icon={Globe}
            title="Low FX Conversion"
            desc="Get competitive exchange rates with no hidden markups."
          />

        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-3 bg-blue-500/10 rounded-lg w-fit mb-4">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
      <p className="text-gray-600 text-sm mt-2">{desc}</p>
    </div>
  );
}
