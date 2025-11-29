import ProductNav from "../ProductNav";
import { Banknote, Smartphone, Globe } from "lucide-react";

export default function MikasiPayPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">

        <ProductNav />

        <div className="flex items-center gap-4 mb-10">
          <div className="h-16 w-16 rounded-xl bg-yellow-500/10 border border-yellow-300 flex items-center justify-center">
            <Banknote className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">MikasiPay</h1>
            <p className="text-yellow-600 font-medium mt-1">
              Modern payments for everyday life.
            </p>
          </div>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          MikasiPay lets you pay merchants, taxi fares, bills, airtime and more —
          directly from your Mikasi Wallet. It’s fast, safe and built to replace cash
          with a smooth digital experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Feature
            icon={Smartphone}
            title="Instant QR Payments"
            desc="Scan & pay instantly at participating merchants."
          />

          <Feature
            icon={Banknote}
            title="Zero Cash Needed"
            desc="Top-up, withdraw or spend from your phone — no physical cash required."
          />

          <Feature
            icon={Globe}
            title="Pay Bills Easily"
            desc="Electricity, water, rent, airtime and school fees — all in one place."
          />

          <Feature
            icon={Banknote}
            title="Low Merchant Fees"
            desc="Affordable pricing for small businesses & vendors."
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
