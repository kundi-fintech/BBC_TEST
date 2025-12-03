"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
// We only need this ONE import. The "../../" goes up to 'products', then 'app', then finds 'components'.
import ProductSwitcher from "../../components/ProductSwitcher"; 

import { 
  ArrowLeft, 
  Banknote, 
  Smartphone, 
  Globe, 
  QrCode, 
  Zap, 
  Receipt, 
  Store,
  CheckCircle2,
  ScanLine
} from "lucide-react";

export default function KundiPayPage() {
  const [scanState, setScanState] = useState("scanning"); // scanning | paying | success

  // Auto-play the animation
  useEffect(() => {
    const timer = setInterval(() => {
        setScanState((prev) => {
            if (prev === "scanning") return "paying";
            if (prev === "paying") return "success";
            return "scanning";
        });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-amber-500/20 selection:text-amber-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[60vw] h-[60vw] bg-amber-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-yellow-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
      </div>

      {/* NAV */}
      <nav className="relative z-50 px-6 py-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-amber-600 transition-colors"
        >
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-amber-200 shadow-sm">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back
        </Link>
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20">
              <span className="font-extrabold text-white text-xs">K</span>
            </div>
            <span className="font-bold text-slate-900">Pay</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* LEFT COLUMN: PITCH */}
            <div className="lg:col-span-5 space-y-10 animate-in slide-in-from-bottom-6 duration-700">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 shadow-sm mb-6">
                        <QrCode className="w-3 h-3 text-amber-600" />
                        <span className="text-xs font-bold text-amber-800 tracking-wide uppercase">Scan & Go</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                        Leave your cash <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">at home.</span>
                    </h1>
                    <p className="text-xl text-slate-500 leading-relaxed">
                        KundiPay is the safest way to pay for everyday life. Scan QR codes at merchants, pay taxi fares instantly, and settle bills directly from your Kundi Wallet.
                    </p>
                </div>

                <div className="space-y-6">
                    <FeatureRow 
                        icon={Zap} 
                        title="Instant QR Payments" 
                        desc="Scan Zapper, SnapScan, or Masterpass codes. One app for every merchant." 
                    />
                    <FeatureRow 
                        icon={Globe} 
                        title="Bill Payments" 
                        desc="Buy electricity, airtime, and pay DStv without leaving your couch." 
                    />
                    <FeatureRow 
                        icon={Banknote} 
                        title="Zero Fees" 
                        desc="Paying merchants is always free for you. No hidden transaction costs." 
                    />
                </div>

                <div className="pt-4">
                    <Link href="/auth/signup" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white text-lg font-bold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-amber-600 transition-all duration-300">
                        Open Wallet
                    </Link>
                </div>
            </div>

            {/* RIGHT COLUMN: SCANNER SIMULATOR */}
            <div className="lg:col-span-7 relative flex justify-center lg:block">
                
                {/* Visual Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-amber-200/40 to-yellow-200/40 blur-3xl rounded-full -z-10"></div>

                {/* THE PHONE FRAME */}
                <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden mx-auto ring-1 ring-white/20">
                    
                    {/* Status Bar Mock */}
                    <div className="absolute top-0 w-full h-8 flex justify-between px-6 items-center z-20 text-white/50 text-[10px] font-bold">
                        <span>9:41</span>
                        <div className="flex gap-1">
                            <div className="w-4 h-2 bg-white/50 rounded-sm"></div>
                            <div className="w-3 h-2 bg-white/50 rounded-sm"></div>
                        </div>
                    </div>

                    {/* APP SCREEN */}
                    <div className="w-full h-full bg-slate-800 relative flex flex-col">
                        
                        {/* 1. SCANNING STATE */}
                        {scanState === "scanning" && (
                            <div className="absolute inset-0 bg-black flex flex-col items-center justify-center animate-in fade-in duration-300">
                                <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                                {/* Camera Viewfinder */}
                                <div className="w-64 h-64 border-2 border-amber-400 rounded-3xl relative flex items-center justify-center">
                                    <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-amber-400 -mt-1 -ml-1 rounded-tl-xl"></div>
                                    <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-amber-400 -mt-1 -mr-1 rounded-tr-xl"></div>
                                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-amber-400 -mb-1 -ml-1 rounded-bl-xl"></div>
                                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-amber-400 -mb-1 -mr-1 rounded-br-xl"></div>
                                    
                                    <ScanLine className="w-full text-amber-400/50 animate-pulse absolute top-1/2 -translate-y-1/2" />
                                    <QrCode className="w-32 h-32 text-white/20" />
                                </div>
                                <p className="mt-8 text-white font-medium">Scanning Merchant Code...</p>
                            </div>
                        )}

                        {/* 2. PAYING STATE */}
                        {scanState === "paying" && (
                            <div className="absolute inset-0 bg-slate-50 flex flex-col items-center pt-20 px-6 animate-in slide-in-from-bottom duration-300">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                                    <Store className="w-8 h-8 text-orange-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">Woolworths Food</h3>
                                <p className="text-slate-500 text-sm mb-8">V&A Waterfront</p>
                                
                                <div className="text-4xl font-extrabold text-slate-900 mb-8">R 245.50</div>
                                
                                <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2">
                                    <Zap className="w-4 h-4 fill-white" /> Paying...
                                </button>
                            </div>
                        )}

                        {/* 3. SUCCESS STATE */}
                        {scanState === "success" && (
                            <div className="absolute inset-0 bg-emerald-500 flex flex-col items-center justify-center px-6 text-white animate-in zoom-in-95 duration-300">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
                                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Payment Sent!</h3>
                                <p className="text-emerald-100 mb-8">Transaction #99281</p>
                                
                                <div className="bg-white/10 backdrop-blur rounded-2xl p-4 w-full border border-white/20">
                                    <div className="flex justify-between mb-2 text-sm text-emerald-50">
                                        <span>Merchant</span>
                                        <span className="font-bold text-white">Woolworths</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-emerald-50">
                                        <span>Amount</span>
                                        <span className="font-bold text-white">R 245.50</span>
                                    </div>
                                </div>
                            </div>
                        )}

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
    <div className="mt-1 h-10 w-10 shrink-0 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
        <Icon className="w-5 h-5" />
    </div>
    <div>
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed mt-1">{desc}</p>
    </div>
  </div>
);