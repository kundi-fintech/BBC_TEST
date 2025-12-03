"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Zap,
  Calendar,
  Info,
  ChevronRight,
  UploadCloud,
  CheckCircle2,
  Lock,
  Banknote,
  FileText
} from "lucide-react";

export default function LoanPage() {
  // --- STATE FOR CALCULATOR ---
  const [amount, setAmount] = useState(1500); // Default loan amount
  const [days, setDays] = useState(30); // Default duration
  const [isHoveringDocs, setIsHoveringDocs] = useState(false);

  // --- CALCULATIONS ---
  // Mock logic: 15% flat fee for simplicity + dynamic date
  const interestRate = 0.15;
  const serviceFee = 55.00; // Fixed admin fee
  
  const { interest, totalRepayment, dueDate } = useMemo(() => {
    const interest = amount * interestRate;
    const total = amount + interest + serviceFee;
    
    const date = new Date();
    date.setDate(date.getDate() + days);
    const dateString = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

    return {
      interest: interest.toFixed(2),
      totalRepayment: total.toFixed(2),
      dueDate: dateString,
    };
  }, [amount, days]);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-amber-100/30 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-100/30 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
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
            <span className="font-bold text-slate-900">Loans</span>
        </div>
      </nav>

      {/* MAIN LAYOUT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* LEFT COLUMN: PITCH & KYC PREVIEW */}
          <div className="lg:col-span-7 space-y-10 animate-in slide-in-from-bottom-6 duration-700">
            
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 shadow-sm mb-6">
                <Sparkles className="w-3 h-3 text-amber-600 fill-amber-600" />
                <span className="text-xs font-bold text-amber-800 tracking-wide uppercase">Instant Approval</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Liquidity when <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">life happens.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-lg leading-relaxed">
                Short-term credit based on your Kundi transaction history. No paperwork, no queues. Money in your wallet in 30 seconds.
              </p>
            </div>

            {/* Feature Grid (Bento Style) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FeatureCard 
                    icon={Zap} 
                    title="Instant Payout" 
                    desc="Funds settle to your Kundi wallet immediately after approval."
                    color="bg-amber-100"
                    iconColor="text-amber-600"
                />
                <FeatureCard 
                    icon={Calendar} 
                    title="Flexible Terms" 
                    desc="Choose a repayment date that aligns with your payday."
                    color="bg-blue-100"
                    iconColor="text-blue-600"
                />
                <FeatureCard 
                    icon={ShieldCheck} 
                    title="Transparent" 
                    desc="One fixed fee. No compound interest or hidden penalties."
                    color="bg-emerald-100"
                    iconColor="text-emerald-600"
                />
                <FeatureCard 
                    icon={Banknote} 
                    title="Credit Builder" 
                    desc="Repay on time to unlock up to R10,000 in credit limits."
                    color="bg-slate-100"
                    iconColor="text-slate-600"
                />
            </div>

            {/* KYC / Verification Teaser */}
            <div 
                className="relative group rounded-3xl border border-slate-200 bg-white p-8 overflow-hidden transition-all hover:border-emerald-300 hover:shadow-lg"
                onMouseEnter={() => setIsHoveringDocs(true)}
                onMouseLeave={() => setIsHoveringDocs(false)}
            >
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Verification Required</h3>
                        <p className="text-sm text-slate-500">To adhere to financial regulations, we need:</p>
                    </div>
                    <div className="bg-slate-100 p-2 rounded-full">
                        <Lock className="w-5 h-5 text-slate-400" />
                    </div>
                </div>

                <div className="space-y-3">
                    <DocItem label="Valid ID / Passport" isReady={true} />
                    <DocItem label="Liveness Selfie" isReady={true} />
                    <DocItem label="Proof of Income (3 months)" isReady={false} />
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                     <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Level 1 Limit: R500</span>
                     <button className="text-sm font-bold text-emerald-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                        Upgrade Verification <ChevronRight className="w-4 h-4" />
                     </button>
                </div>

                {/* Hover Effect Overlay */}
                <div className={`absolute inset-0 bg-emerald-500/5 backdrop-blur-[1px] flex items-center justify-center transition-opacity duration-300 ${isHoveringDocs ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                     <div className="bg-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2">
                        <UploadCloud className="w-5 h-5 text-emerald-600" />
                        <span className="font-bold text-slate-900">Upload Documents</span>
                     </div>
                </div>
            </div>

          </div>

          {/* RIGHT COLUMN: INTERACTIVE CALCULATOR */}
          <div className="lg:col-span-5 relative lg:block animate-in slide-in-from-right-8 duration-700 delay-200">
             <div className="sticky top-10">
                
                {/* Visual Depth Blobs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[110%] bg-gradient-to-br from-amber-200/40 via-white/0 to-emerald-200/40 blur-3xl rounded-full -z-10"></div>

                {/* Calculator Card */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 relative overflow-hidden ring-1 ring-slate-900/5">
                    
                    {/* Top Section: Credit Limit */}
                    <div className="mb-8">
                        <div className="flex justify-between items-end mb-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Limit</label>
                            <span className="text-xs font-bold text-emerald-600">Level 2 Verified</span>
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                            <div className="w-[35%] h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"></div>
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium font-mono">
                            <span>R0</span>
                            <span>R5,000</span>
                        </div>
                    </div>

                    <hr className="border-slate-100 mb-8" />

                    {/* Slider 1: Amount */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-bold text-slate-700">I want to borrow</span>
                            <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 font-mono font-bold text-slate-900 text-lg">
                                R{amount}
                            </div>
                        </div>
                        <input 
                            type="range" 
                            min="100" 
                            max="5000" 
                            step="100" 
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900 hover:accent-emerald-500 transition-all"
                        />
                         <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
                            <span>R100</span>
                            <span>R5,000</span>
                        </div>
                    </div>

                    {/* Slider 2: Duration */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-bold text-slate-700">For a duration of</span>
                            <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 font-mono font-bold text-slate-900 text-lg">
                                {days} Days
                            </div>
                        </div>
                        <input 
                            type="range" 
                            min="7" 
                            max="60" 
                            step="1" 
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900 hover:accent-emerald-500 transition-all"
                        />
                        <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
                            <span>7 Days</span>
                            <span>60 Days</span>
                        </div>
                    </div>

                    {/* Summary Receipt */}
                    <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-100 mb-6 space-y-3">
                         <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Service Fee</span>
                            <span className="font-mono text-slate-900">R{serviceFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Interest ({interestRate * 100}%)</span>
                            <span className="font-mono text-slate-900">R{interest}</span>
                        </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Due Date</span>
                            <span className="font-bold text-amber-600 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> {dueDate}
                            </span>
                        </div>
                        <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                            <span className="font-bold text-slate-700">Total Repayment</span>
                            <span className="text-2xl font-extrabold text-slate-900">R{totalRepayment}</span>
                        </div>
                    </div>

                    <button className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-lg shadow-xl shadow-slate-900/10 hover:shadow-amber-500/20 hover:bg-slate-800 transition-all active:scale-[0.98]">
                        Apply for R{amount}
                    </button>
                    
                    <p className="text-center mt-4 text-[10px] text-slate-400 leading-tight mx-auto max-w-xs">
                        By clicking Apply, you agree to the credit check terms. Loans are subject to affordability assessment.
                    </p>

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

/* --- SUB COMPONENTS --- */

function FeatureCard({ icon: Icon, title, desc, color, iconColor }) {
  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className={`p-2.5 ${color} rounded-xl w-fit mb-3`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <h3 className="font-bold text-slate-900 text-base mb-1">{title}</h3>
      <p className="text-slate-500 text-sm leading-snug">{desc}</p>
    </div>
  );
}

function DocItem({ label, isReady }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isReady ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
                    {isReady ? <CheckCircle2 className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                </div>
                <span className={`text-sm font-medium ${isReady ? 'text-slate-900' : 'text-slate-400'}`}>{label}</span>
            </div>
            {!isReady && <span className="text-[10px] font-bold bg-slate-200 text-slate-500 px-2 py-1 rounded">MISSING</span>}
        </div>
    )
}