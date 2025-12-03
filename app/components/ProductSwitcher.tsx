"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Send, 
  CreditCard, 
  Banknote, 
  HeartHandshake, 
  Sparkles, 
  Globe, 
  Smartphone 
} from "lucide-react";

export default function ProductSwitcher() {
  const pathname = usePathname();

  const products = [
    { name: "Remittance", slug: "kundi_remittance", icon: Send },
    { name: "Kundi Card", slug: "kundi_card", icon: CreditCard },
    { name: "KundiPay", slug: "kundi_pay", icon: Banknote },
    { name: "Funeral Cover", slug: "kundi_funeralcover", icon: HeartHandshake },
    { name: "Instant Loan", slug: "kundi_instantloan", icon: Sparkles },
    { name: "KundiSave", slug: "kundi_save", icon: Globe },
    { name: "Airtime", slug: "kundi_  airtime", icon: Smartphone },
  ];

  return (
    <div className="w-full py-12 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">
            Explore other Kundi Products
        </p>
        
        <div className="flex flex-wrap justify-center gap-3">
          {products.map((p) => {
            const isActive = pathname.includes(p.slug);
            
            return (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className={`
                  flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 border
                  ${isActive 
                    ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/20" 
                    : "bg-slate-50 text-slate-500 border-slate-100 hover:bg-white hover:border-emerald-200 hover:text-emerald-600 hover:shadow-md"
                  }
                `}
              >
                <p.icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : ""}`} />
                {p.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}