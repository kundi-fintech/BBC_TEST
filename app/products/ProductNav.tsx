"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ProductNav() {
  const products = [
    { name: "Remittance", slug: "remittance" },
    { name: "Mikasi Card", slug: "card" },
    { name: "MikasiPay", slug: "mikasipay" },
    { name: "Funeral Cover", slug: "funeral-cover" },
    { name: "Instant Loan", slug: "instant-loan" },
    { name: "MikasiSave", slug: "mikasistore" },
  ];

  return (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
      
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium transition"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Product Switcher */}
      <div className="flex flex-wrap gap-3">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="px-4 py-2 rounded-full border border-gray-300 bg-white text-sm hover:bg-gray-100 hover:border-emerald-500 transition font-medium"
          >
            {p.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
