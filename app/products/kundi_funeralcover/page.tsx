"use client";

import React, { useState } from "react";
import Link from "next/link";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  HeartHandshake,
  Users,
  Plane,
  ShieldCheck,
  CheckCircle2,
  Baby,
  User,
  Armchair,
  ChevronDown,
  Scale,
  Phone,
  AlertCircle,
  FileText,
  Briefcase,
  GraduationCap,
  Ambulance,
  Plus
} from "lucide-react";

/* --- DATA: MAIN PLANS --- */
const MAIN_PLANS = [
  {
    name: "Send Me Home",
    target: "Individual",
    premium: 37.50,
    payout: 20000,
    accidental: 17500,
    spouse: null,
    children: null,
    extended_limit: "None",
    color: "slate"
  },
  {
    name: "Send Me Home Gold",
    target: "Individual (Premium)",
    premium: 62.50,
    payout: 32500,
    accidental: 22500,
    spouse: null,
    children: null,
    extended_limit: "4 Members (21+)",
    color: "amber" // Special styling
  },
  {
    name: "Send Us Home Parent",
    target: "Main + 4 Children",
    premium: 87.00,
    payout: 30000,
    accidental: 22500,
    spouse: null,
    children: [
      { age: "0-5", cover: 3000 },
      { age: "6-13", cover: 6000 },
      { age: "14-21", cover: 9000 },
    ],
    extended_limit: "4 Adults + 2 Children",
    color: "indigo"
  },
  {
    name: "Send Us Home Family",
    target: "Main + Spouse + 4 Kids",
    premium: 135.00,
    payout: 35000,
    accidental: 25000,
    spouse: 26250,
    children: [
      { age: "0-5", cover: 3500 },
      { age: "6-13", cover: 7000 },
      { age: "14-21", cover: 10500 },
    ],
    extended_limit: "4 Adults + 2 Children",
    color: "emerald"
  }
];

/* --- DATA: EXTENDED FAMILY RATES --- */
const AGE_CATEGORIES = [
  { label: "0 – 11 Months", id: "infant", icon: Baby,
    opt1: { cover: 1500, prem: 3.50 }, opt2: { cover: 3000, prem: 7.00 }, opt3: { cover: 4500, prem: 10.50 } },
  { label: "1 – 5 Years", id: "toddler", icon: Baby,
    opt1: { cover: 2500, prem: 3.50 }, opt2: { cover: 5000, prem: 7.00 }, opt3: { cover: 7500, prem: 10.50 } },
  { label: "6 – 13 Years", id: "child", icon: User,
    opt1: { cover: 3500, prem: 3.50 }, opt2: { cover: 7000, prem: 7.00 }, opt3: { cover: 10500, prem: 10.50 } },
  { label: "14 – 18 Years", id: "teen", icon: User,
    opt1: { cover: 5000, prem: 3.50 }, opt2: { cover: 10000, prem: 7.00 }, opt3: { cover: 15000, prem: 10.50 } },
  { label: "19 – 55 Years", id: "adult", icon: User,
    opt1: { cover: 5000, prem: 20.00 }, opt2: { cover: 10000, prem: 40.00 }, opt3: { cover: 15000, prem: 60.00 } },
  { label: "56 – 65 Years", id: "senior", icon: Armchair,
    opt1: { cover: 5000, prem: 25.00 }, opt2: { cover: 10000, prem: 50.00 }, opt3: { cover: 15000, prem: 75.00 } },
  { label: "66 – 75 Years", id: "elder", icon: Armchair,
    opt1: { cover: 5000, prem: 30.00 }, opt2: { cover: 10000, prem: 60.00 }, opt3: { cover: 15000, prem: 90.00 } },
  { label: "76 – 85 Years", id: "late_elder", icon: Armchair,
    opt1: { cover: 5000, prem: 40.00 }, opt2: { cover: 10000, prem: 80.00 }, opt3: { cover: 15000, prem: 120.00 } },
];

export default function FuneralCoverPage() {
  const [selectedAgeIndex, setSelectedAgeIndex] = useState(4); // Default to Adult (19-55)
  const currentCategory = AGE_CATEGORIES[selectedAgeIndex];

  // Formatting currency
  const fmt = (val) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 0 }).format(val);
  const fmtCents = (val) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 2 }).format(val);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[20%] w-[60vw] h-[60vw] bg-indigo-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
      </div>

      {/* NAV */}
      <nav className="relative z-50 px-6 py-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
        >
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-indigo-200 shadow-sm">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back
        </Link>
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20">
              <span className="font-extrabold text-white text-xs">K</span>
            </div>
            <span className="font-bold text-slate-900">Cover</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        
        {/* HERO */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-in slide-in-from-bottom-4 duration-700">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 shadow-sm mb-6">
                <HeartHandshake className="w-3 h-3 text-indigo-600 fill-indigo-600" />
                <span className="text-xs font-bold text-indigo-800 tracking-wide uppercase">Kundi Family Care</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Complete peace of mind,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">for you and yours.</span>
           </h1>
           <p className="text-xl text-slate-500 leading-relaxed">
                Choose a plan for yourself, your spouse, and children. Then add extended family members as needed.
           </p>
        </div>

        {/* --- SECTION 1: MAIN PLANS --- */}
        <div className="mb-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">1</span>
                Choose your Core Plan
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {MAIN_PLANS.map((plan, i) => {
                    // Dynamic Styling based on Plan Type
                    const isGold = plan.color === 'amber';
                    const isFamily = plan.color === 'emerald';
                    
                    let borderColor = "border-slate-200";
                    let bgColor = "bg-white";
                    let ring = "";

                    if (isGold) {
                        borderColor = "border-amber-200";
                        bgColor = "bg-amber-50/50";
                        ring = "ring-1 ring-amber-400/30";
                    }
                    if (isFamily) {
                        borderColor = "border-emerald-200";
                        bgColor = "bg-emerald-50/50";
                    }

                    return (
                        <div key={i} className={`relative flex flex-col p-6 rounded-3xl border ${borderColor} ${bgColor} ${ring} shadow-lg hover:shadow-xl transition-all duration-300 group`}>
                             
                             {isGold && <div className="absolute top-0 right-0 bg-amber-400 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">POPULAR</div>}
                             
                             <div className="mb-6">
                                <h3 className={`text-lg font-bold text-slate-900 leading-tight min-h-[48px] ${isGold ? 'text-amber-800' : ''}`}>{plan.name}</h3>
                                <p className="text-xs text-slate-500 mb-4">{plan.target}</p>
                                <div className="flex items-baseline gap-1">
                                    <span className={`text-3xl font-extrabold ${isGold ? 'text-amber-600' : isFamily ? 'text-emerald-600' : 'text-slate-900'}`}>
                                        R{plan.premium}
                                    </span>
                                    <span className="text-xs font-semibold text-slate-400">/mo</span>
                                </div>
                             </div>

                             <div className="space-y-4 mb-6 flex-1">
                                {/* Main Cover */}
                                <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/60">
                                    <span className="text-slate-500">Main Member</span>
                                    <span className="font-bold text-slate-900">{fmt(plan.payout)}</span>
                                </div>
                                
                                {/* Accidental */}
                                <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/60">
                                    <span className="text-slate-500">Accidental</span>
                                    <span className="font-bold text-slate-900">{fmt(plan.accidental)}</span>
                                </div>

                                {/* Spouse */}
                                {plan.spouse && (
                                    <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/60">
                                        <span className="text-slate-500">Spouse</span>
                                        <span className="font-bold text-slate-900">{fmt(plan.spouse)}</span>
                                    </div>
                                )}

                                {/* Children breakdown */}
                                {plan.children ? (
                                    <div className="bg-white/60 rounded-lg p-3 text-xs space-y-1">
                                        <p className="font-semibold text-slate-700 mb-1">Children Cover:</p>
                                        {plan.children.map((c, idx) => (
                                            <div key={idx} className="flex justify-between">
                                                <span className="text-slate-500">{c.age} yrs</span>
                                                <span className="font-medium">{fmt(c.cover)}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/60 opacity-50">
                                        <span className="text-slate-500">Children</span>
                                        <span className="font-medium text-slate-400">--</span>
                                    </div>
                                )}
                             </div>

                             {/* Extras Badge */}
                             <div className="bg-white rounded-xl p-3 border border-slate-100 mb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Plane className="w-3 h-3 text-indigo-500" />
                                    <span className="text-[10px] font-bold text-slate-600 uppercase">Repatriation Included*</span>
                                </div>
                                <div className="flex justify-between gap-2 text-[10px] text-slate-400">
                                    <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3"/> Teacher</span>
                                    <span className="flex items-center gap-1"><Scale className="w-3 h-3"/> Legal</span>
                                    <span className="flex items-center gap-1"><Ambulance className="w-3 h-3"/> Trauma</span>
                                </div>
                             </div>

                             <div className="text-[10px] text-center text-slate-400 mb-3">
                                Add up to <strong className="text-slate-600">{plan.extended_limit}</strong> extended family members below.
                             </div>

                             <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all shadow-md ${isGold ? 'bg-amber-500 text-white hover:bg-amber-600' : isFamily ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                                Select Plan
                             </button>
                        </div>
                    )
                })}
            </div>
        </div>


        {/* --- SECTION 2: EXTENDED FAMILY --- */}
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden shadow-2xl">
            {/* Texture */}
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[100px]"></div>

            <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-slate-700/50 pb-8">
                    <div>
                         <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-slate-900 text-sm">2</span>
                            Add Extended Family
                        </h2>
                        <p className="text-slate-400">Grandparents, aunts, uncles or adult children. Add them to your plan.</p>
                    </div>
                    {/* Interactive Dropdown */}
                    <div className="flex items-center gap-3 bg-slate-800 p-2 rounded-2xl border border-slate-700">
                         <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white">
                            <Plus className="w-5 h-5" />
                         </div>
                         <select 
                            value={selectedAgeIndex}
                            onChange={(e) => setSelectedAgeIndex(Number(e.target.value))}
                            className="bg-transparent text-white font-bold outline-none cursor-pointer pr-4"
                        >
                            {AGE_CATEGORIES.map((cat, index) => (
                                <option key={index} value={index} className="text-slate-900">
                                    {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* 3 Options Grid for Extended */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Option 1 */}
                    <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 text-center hover:bg-slate-800 transition-colors">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Cover Option 1</div>
                        <div className="text-3xl font-bold mb-1">{fmt(currentCategory.opt1.cover)}</div>
                        <div className="text-slate-400 text-sm mb-6">Cash Payout</div>
                        <div className="border-t border-slate-700 pt-4">
                            <div className="text-xl font-bold text-indigo-400 mb-3">{fmtCents(currentCategory.opt1.prem)}<span className="text-sm text-slate-500">/mo</span></div>
                            <button className="w-full py-2 rounded-lg border border-slate-600 hover:bg-white hover:text-slate-900 transition-colors font-semibold text-sm">Add</button>
                        </div>
                    </div>

                    {/* Option 2 */}
                    <div className="bg-indigo-600/20 border border-indigo-500/50 rounded-3xl p-6 text-center relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">RECOMMENDED</div>
                        <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-4">Cover Option 2</div>
                        <div className="text-3xl font-bold mb-1">{fmt(currentCategory.opt2.cover)}</div>
                        <div className="text-slate-400 text-sm mb-6">Cash Payout</div>
                        <div className="border-t border-indigo-500/30 pt-4">
                            <div className="text-xl font-bold text-indigo-400 mb-3">{fmtCents(currentCategory.opt2.prem)}<span className="text-sm text-slate-500">/mo</span></div>
                            <button className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors font-semibold text-sm">Add</button>
                        </div>
                    </div>

                    {/* Option 3 */}
                    <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 text-center hover:bg-slate-800 transition-colors">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Cover Option 3</div>
                        <div className="text-3xl font-bold mb-1">{fmt(currentCategory.opt3.cover)}</div>
                        <div className="text-slate-400 text-sm mb-6">Cash Payout</div>
                        <div className="border-t border-slate-700 pt-4">
                            <div className="text-xl font-bold text-indigo-400 mb-3">{fmtCents(currentCategory.opt3.prem)}<span className="text-sm text-slate-500">/mo</span></div>
                            <button className="w-full py-2 rounded-lg border border-slate-600 hover:bg-white hover:text-slate-900 transition-colors font-semibold text-sm">Add</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center text-center pb-16">
            <Link href="/auth/signup" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-slate-900 text-white text-lg font-bold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-indigo-600 transition-all duration-300">
                <Users className="w-5 h-5" />
                Start My Application
            </Link>
            <p className="mt-4 text-sm text-slate-500">Takes less than 3 minutes. No medical exams required.</p>
        </div>

        {/* --- TERMS & CONDITIONS SECTION --- */}
        <div className="mt-10 border-t border-slate-200 pt-12 pb-20">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <div className="flex items-center gap-2 mb-6">
                    <Scale className="w-5 h-5 text-slate-400" />
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">Terms, Conditions & Underwriting</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-slate-500 leading-relaxed">
                    
                    {/* Column 1: Underwriting */}
                    <div className="space-y-4">
                        <p>
                            <strong className="text-slate-700">Underwriting:</strong> All products are underwritten by <strong className="text-slate-900">Guardrisk</strong> except those marked with (*) which are provided by <strong className="text-slate-900">Europ Assist</strong>. Repatriation is a non-financial product. Guardrisk is a licensed insurance provider with FSP Number 76.
                        </p>
                        <p>
                            <strong className="text-slate-700">Value Assistance:</strong> Value Added Services (Teacher, Legal, Trauma) and Repatriation (8 Seater Van) are available to all Main Members and Extended Family members across all plans.
                        </p>
                        <p>
                            <strong className="text-slate-700">Waiting Periods:</strong> All cover plans are subject to a six (6) month waiting period in the case of natural death. Accidental death is covered from the commencement date.
                        </p>
                        <p className="flex items-start gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>Disclosure of inaccurate information during the application process may influence your claim payout. Terms and Conditions apply.</span>
                        </p>
                    </div>

                    {/* Column 2: Exclusions & Contact */}
                    <div className="space-y-4">
                        <div>
                            <strong className="text-slate-700 block mb-1">Exclusions</strong>
                            <ul className="list-disc pl-4 space-y-1">
                                <li>Suicide within the first 12 months from the commencement date of cover.</li>
                                <li>Criminal acts by the insured life or beneficiary.</li>
                            </ul>
                        </div>
                        
                        <div className="pt-4 mt-4 border-t border-slate-200">
                            <strong className="text-slate-700 block mb-2">Need more information?</strong>
                            <div className="flex flex-col gap-2">
                                <a href="tel:0860018556" className="inline-flex items-center gap-2 text-indigo-600 hover:underline font-semibold">
                                    <Phone className="w-3 h-3" />
                                    086 001 8556
                                </a>
                                <Link href="/terms" className="inline-flex items-center gap-2 text-indigo-600 hover:underline font-semibold">
                                    <FileText className="w-3 h-3" />
                                    Read Full Policy Wording
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

    </div>

      {/* FOOTER NAV / SWITCHER */}
      <ProductSwitcher />

    </div>
  );
}

