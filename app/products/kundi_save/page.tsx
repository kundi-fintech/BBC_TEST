"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  TrendingUp,
  DollarSign,
  Clock,
  ShieldCheck,
  ArrowRight,
  Zap,
  CheckCircle2,
  Lock
} from "lucide-react";

export default function KundiSavePage() {
  // --- CALCULATOR STATE ---
  const [amount, setAmount] = useState(5000);
  
  // Logic for projection
  const maxRate = 0.10;  // 10%
  const bankRate = 0.035; // 3.5% avg bank

  const projection = useMemo(() => {
    return {
      kundiHigh: (amount * (1 + maxRate)).toFixed(0),
      bank: (amount * (1 + bankRate)).toFixed(0),
      // Calculate profit only
      profit: ((amount * (1 + maxRate)) - amount).toFixed(0),
      diff: ((amount * (1 + maxRate)) - (amount * (1 + bankRate))).toFixed(0)
    };
  }, [amount]);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[30%] w-[60vw] h-[60vw] bg-emerald-100/50 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-teal-100/50 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
      </div>

      {/* NAV */}
      <nav className="relative z-50 px-6 py-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-emerald-600 transition-colors"
        >
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-emerald-200 shadow-sm">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back
        </Link>
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20">
              <span className="font-extrabold text-white text-xs">K</span>
            </div>
            <span className="font-bold text-slate-900">Save</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT COLUMN: PITCH */}
            <div className="lg:col-span-5 space-y-10 animate-in slide-in-from-bottom-6 duration-700">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm mb-6">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-800 tracking-wide uppercase">Powered by VALR</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                        Beat inflation.<br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Save in Dollars.</span>
                    </h1>
                    <p className="text-xl text-slate-500 leading-relaxed">
                        Convert your ZAR to Digital Dollars (USDC) instantly. Your funds are entered into hourly lending auctions, earning you up to 10% APY.
                    </p>
                </div>

                <div className="space-y-6">
                    <FeatureRow 
                        icon={DollarSign} 
                        title="Digital Dollar Protection" 
                        desc="Store your wealth in USDC to protect against local currency fluctuations. It's like having a USD account in your pocket." 
                    />
                    <FeatureRow 
                        icon={Clock} 
                        title="Hourly Auctions" 
                        desc="We partner with VALR to lend your funds to vetted borrowers every hour. This keeps yields high (2.1% - 10%)." 
                    />
                    <FeatureRow 
                        icon={ShieldCheck} 
                        title="Safe & Secure" 
                        desc="Your assets are held in 1:1 backed USDC. No signup fees, no monthly fees, and cash out anytime." 
                    />
                </div>

                <div className="pt-4">
                    <Link href="/auth/signup" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white text-lg font-bold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-emerald-600 transition-all duration-300">
                        Start Saving Now
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>

            {/* RIGHT COLUMN: SIMULATOR & DASHBOARD */}
            <div className="lg:col-span-7 relative">
                
                {/* Visual Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-teal-200/30 to-emerald-200/30 blur-3xl rounded-full -z-10"></div>

                {/* --- CARD 1: THE YIELD CALCULATOR --- */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 mb-8 relative overflow-hidden">
                    
                    {/* Header */}
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Savings Projection</h3>
                            <p className="text-xs text-slate-500">Based on 12-month performance</p>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-extrabold text-emerald-600">~10%</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target APY</div>
                        </div>
                    </div>

                    {/* Interactive Slider Input */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-slate-700">If I deposit</span>
                            <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 font-mono font-bold text-slate-900 text-lg">
                                R {amount.toLocaleString()}
                            </div>
                        </div>
                        <input 
                            type="range" 
                            min="1000" 
                            max="100000" 
                            step="1000" 
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900 hover:accent-emerald-500 transition-all"
                        />
                    </div>

                    {/* NEW SECTION: BIG RESULT DISPLAY */}
                    <div className="bg-slate-50 rounded-2xl p-6 mb-8 flex flex-col items-center justify-center text-center border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">In 12 months, you could have</p>
                        <div className="text-5xl font-extrabold text-slate-900 tracking-tight">
                             R {Number(projection.kundiHigh).toLocaleString()}
                        </div>
                        <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 rounded text-[10px] font-bold text-emerald-700">
                            <TrendingUp className="w-3 h-3" />
                            + R {Number(projection.profit).toLocaleString()} Profit
                        </div>
                    </div>

                    {/* Visual Chart Comparison */}
                    <div className="space-y-4 mb-6">
                        {/* Kundi Bar */}
                        <div className="space-y-1">
                             <div className="flex justify-between text-xs font-bold text-slate-700">
                                 <span>KundiSave (10%)</span>
                                 <span>R {Number(projection.kundiHigh).toLocaleString()}</span>
                             </div>
                             <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                                 <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-full animate-in slide-in-from-left duration-1000"></div>
                             </div>
                        </div>

                        {/* Bank Bar */}
                        <div className="space-y-1 opacity-60">
                             <div className="flex justify-between text-xs font-bold text-slate-500">
                                 <span>Regular Bank (3.5%)</span>
                                 <span>R {Number(projection.bank).toLocaleString()}</span>
                             </div>
                             <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                                 {/* Width relative to Kundi (approx) */}
                                 <div 
                                    className="h-full bg-slate-400 transition-all duration-500" 
                                    style={{ width: `${(projection.bank / projection.kundiHigh) * 100}%` }}
                                 ></div>
                             </div>
                        </div>
                    </div>

                    {/* Comparison Message */}
                    <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 flex items-start gap-3">
                        <Zap className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-emerald-800 font-medium leading-relaxed">
                            <span className="font-bold">Beats the bank.</span> By saving in KundiSave, you could earn <span className="underline decoration-emerald-400 decoration-2 font-bold">R{Number(projection.diff).toLocaleString()} more</span> per year than a standard savings account.
                        </p>
                    </div>
                </div>

                {/* --- CARD 2: LIVE AUCTION STATUS --- */}
                <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                    {/* Background Texture */}
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Live Auction Status</span>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">VALR Protocol</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 relative z-10">
                        <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Current Yield</div>
                            <div className="text-2xl font-mono font-bold text-white">8.4% <span className="text-xs text-emerald-400">APY</span></div>
                        </div>
                        <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Next Payout</div>
                            <div className="text-2xl font-mono font-bold text-white">14 <span className="text-xs text-slate-400">mins</span></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* --- FOOTER / DISCLAIMERS --- */}
        <div className="mt-20 border-t border-slate-200 pt-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div>
                     <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Lock className="w-4 h-4 text-emerald-600" />
                        Safety & Compliance
                     </h4>
                     <ul className="space-y-3 text-sm text-slate-500">
                        <li className="flex gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Funds are held in secure, audited vaults via VALR.</span>
                        </li>
                        <li className="flex gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Cash in/out at thousands of partner stores (Pick n Pay, Boxer).</span>
                        </li>
                        <li className="flex gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>100% Asset backed. Your USDC is always redeemable 1:1.</span>
                        </li>
                     </ul>
                </div>

                <div className="bg-slate-100 rounded-xl p-6 text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700 block mb-2">Risk Disclosure</strong>
                    Trading or investing in crypto assets (including stablecoins like USDC) involves risk and may result in capital loss due to market fluctuations or regulatory changes. The APY (Annual Percentage Yield) is variable and determined by hourly supply and demand in the lending market. Kundi facilitates access to these protocols but does not guarantee fixed returns.
                </div>
             </div>
        </div>

      </div>

      {/* FOOTER NAV / SWITCHER */}
      <ProductSwitcher />

    </div>
  );
}

/* --- SUB COMPONENTS --- */
const FeatureRow = ({ icon: Icon, title, desc }) => (
  <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 transition-all border border-transparent hover:border-slate-100">
    <div className="mt-1 h-10 w-10 shrink-0 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
        <Icon className="w-5 h-5" />
    </div>
    <div>
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed mt-1">{desc}</p>
    </div>
  </div>
);