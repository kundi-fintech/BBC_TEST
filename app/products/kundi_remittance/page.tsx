"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  Send,
  Globe,
  ShieldCheck,
  RefreshCcw,
  Wallet,
  ArrowRight,
  ChevronDown,
  History,
  Activity,
  CheckCircle2,
  Clock,
  Landmark,
  Zap
} from "lucide-react";

/* --- MOCK DATA --- */
const RECENT_TRANSACTIONS = [
  { id: "TX-9928", name: "Grace Mutambe", method: "EcoCash", amount: "R 2,500.00", status: "Completed", date: "Just now" },
  { id: "TX-9927", name: "John Dube", method: "Bank Transfer", amount: "R 1,200.00", status: "Processing", date: "2 mins ago" },
  { id: "TX-9926", name: "Sarah Ndlovu", method: "Cash Collection", amount: "R 5,000.00", status: "Completed", date: "1 hour ago" },
];

export default function RemittancePage() {
  // --- STATE FOR INTERACTIVE DEMO ---
  const [sendAmount, setSendAmount] = useState(1000);
  const [conversionStep, setConversionStep] = useState(0); // 0: Input, 1: Processing, 2: Sent
  const [activeTab, setActiveTab] = useState("send"); // 'send' or 'fund'

  // Mock Currency Logic
  const rate = 0.053; // ZAR to USD
  const usdcAmount = (sendAmount * rate).toFixed(2);
  const fee = (sendAmount * 0.015).toFixed(2); // 1.5% fee
  const total = (Number(sendAmount) + Number(fee)).toFixed(2);

  // Simulation of "Sending"
  const handleSimulateSend = () => {
    setConversionStep(1); // Show processing
    setTimeout(() => {
        setConversionStep(2); // Show success
        setTimeout(() => setConversionStep(0), 3000); // Reset
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[60vw] h-[60vw] bg-emerald-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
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
            <span className="font-bold text-slate-900">Remit</span>
        </div>
      </nav>

      {/* MAIN LAYOUT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT COLUMN: MARKETING COPY */}
            <div className="lg:col-span-5 space-y-10 animate-in slide-in-from-bottom-6 duration-700">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm mb-6">
                        <Activity className="w-3 h-3 text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-800 tracking-wide uppercase">Live Treasury Rail</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                        Move money at the speed of <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">digital assets.</span>
                    </h1>
                    <p className="text-xl text-slate-500 leading-relaxed">
                        The Kundi Remittance Portal isn't just a bank transfer. It's a real-time treasury engine. Fund your wallet, auto-convert to stablecoin (USDC), and settle instantly across borders.
                    </p>
                </div>

                <div className="space-y-6">
                    <FeatureRow 
                        icon={Zap} 
                        title="Crypto-Backed Speed" 
                        desc="We use USDC rails to move value instantly, bypassing slow traditional banking SWIFT networks." 
                    />
                    <FeatureRow 
                        icon={Wallet} 
                        title="Multi-Currency Wallet" 
                        desc="Hold ZAR, convert to USD, and send to ZWL or KES mobile wallets in one tap." 
                    />
                    <FeatureRow 
                        icon={ShieldCheck} 
                        title="Regulated & Secure" 
                        desc="Bank-grade encryption meets blockchain transparency. Your funds are always visible." 
                    />
                </div>

                <div className="pt-4">
                    <Link href="/auth/signup" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white text-lg font-bold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-emerald-600 transition-all duration-300">
                        Open Free Wallet
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>

            {/* RIGHT COLUMN: APP SIMULATOR */}
            <div className="lg:col-span-7 relative">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-emerald-200/30 to-blue-200/30 blur-3xl rounded-full -z-10"></div>

                {/* THE DASHBOARD CARD */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden ring-1 ring-slate-900/5">
                    
                    {/* App Header */}
                    <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-[2px]">
                                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                                    <span className="font-bold text-xs">MK</span>
                                </div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 font-medium">Total Balance</div>
                                <div className="text-xl font-bold font-mono">ZAR 12,450.00</div>
                            </div>
                        </div>
                        <button className="p-2 bg-slate-800 rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors">
                            <RefreshCcw className="w-4 h-4 text-emerald-400" />
                        </button>
                    </div>

                    {/* App Body */}
                    <div className="p-6 lg:p-8">
                        
                        {/* Tabs */}
                        <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
                            <button 
                                onClick={() => setActiveTab('send')}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'send' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Send Money
                            </button>
                            <button 
                                onClick={() => setActiveTab('fund')}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'fund' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Fund Wallet
                            </button>
                        </div>

                        {/* Interactive Send Widget */}
                        <div className="relative">
                            
                            {/* Success Overlay */}
                            {conversionStep === 2 && (
                                <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95">
                                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 text-emerald-600">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">Sent Successfully!</h3>
                                    <p className="text-sm text-slate-500 mt-2">Transaction ID: #TX-NEW-01</p>
                                </div>
                            )}

                            {/* Main Input */}
                            <div className={`transition-opacity duration-300 ${conversionStep === 1 ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                                <div className="space-y-4">
                                    {/* Amount Input */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">You Send</label>
                                            <input 
                                                type="number" 
                                                value={sendAmount}
                                                onChange={(e) => setSendAmount(e.target.value)}
                                                className="block w-full bg-transparent text-2xl font-bold text-slate-900 outline-none placeholder-slate-300"
                                            />
                                        </div>
                                        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-100">
                                            <div className="w-5 h-5 rounded-full bg-slate-100 overflow-hidden relative">
                                                <div className="absolute inset-0 flex items-center justify-center text-[10px]">🇿🇦</div>
                                            </div>
                                            <span className="font-bold text-sm">ZAR</span>
                                            <ChevronDown className="w-3 h-3 text-slate-400" />
                                        </div>
                                    </div>

                                    {/* Conversion Indicator */}
                                    <div className="flex justify-center -my-2 relative z-10">
                                        <div className="bg-white border border-slate-200 p-1.5 rounded-full shadow-sm text-slate-400">
                                            <ArrowDownUpIcon className="w-4 h-4" />
                                        </div>
                                    </div>

                                    {/* Recipient Input */}
                                    <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex items-center justify-between">
                                        <div>
                                            <label className="text-[10px] font-bold uppercase text-emerald-600/70 tracking-wider">They Receive (Est.)</label>
                                            <div className="text-2xl font-bold text-emerald-700">
                                                ${usdcAmount} <span className="text-sm font-medium text-emerald-600/60">USDC</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-emerald-100">
                                            <div className="w-5 h-5 rounded-full bg-blue-100 overflow-hidden relative flex items-center justify-center text-[8px] font-bold text-blue-600">
                                                $
                                            </div>
                                            <span className="font-bold text-sm text-emerald-900">Wallet</span>
                                            <ChevronDown className="w-3 h-3 text-emerald-400" />
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <div className="flex justify-between items-center text-xs px-2 text-slate-500">
                                        <span>Fee (1.5%)</span>
                                        <span>R{fee}</span>
                                    </div>
                                    
                                    <button 
                                        onClick={handleSimulateSend}
                                        className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                                    >
                                        {conversionStep === 1 ? (
                                            <>
                                                <RefreshCcw className="w-4 h-4 animate-spin" /> Processing...
                                            </>
                                        ) : (
                                            <>Send Money Now</>
                                        )}
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Live Transaction Feed */}
                    <div className="bg-slate-50 border-t border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Activity</h4>
                            <div className="flex items-center gap-1.5">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-[10px] font-bold text-emerald-600">LIVE</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {RECENT_TRANSACTIONS.map((tx) => (
                                <div key={tx.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                            <History className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">{tx.name}</div>
                                            <div className="text-[10px] text-slate-400">{tx.method} • {tx.date}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-slate-900">{tx.amount}</div>
                                        <div className={`text-[10px] font-bold ${tx.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                            {tx.status}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Technical Badge */}
                <div className="absolute -right-4 top-20 bg-white/80 backdrop-blur p-3 rounded-xl border border-slate-200 shadow-lg animate-bounce hidden xl:block" style={{animationDuration: '4s'}}>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span className="text-xs font-bold text-slate-600">USDC Settlement Rail Active</span>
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

const ArrowDownUpIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>
)