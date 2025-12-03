"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  Smartphone,
  CheckCircle2,
  Loader2,
  Signal,
  History,
  User,
  Zap,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

/* --- MOCK DATA --- */
const NETWORKS = [
  { id: "vodacom", name: "Vodacom", color: "bg-red-500", border: "peer-checked:border-red-500", ring: "peer-checked:ring-red-500", text: "text-red-600" },
  { id: "mtn", name: "MTN", color: "bg-yellow-400", border: "peer-checked:border-yellow-400", ring: "peer-checked:ring-yellow-400", text: "text-yellow-600" },
  { id: "cellc", name: "Cell C", color: "bg-orange-500", border: "peer-checked:border-orange-500", ring: "peer-checked:ring-orange-500", text: "text-orange-600" },
  { id: "telkom", name: "Telkom", color: "bg-blue-500", border: "peer-checked:border-blue-500", ring: "peer-checked:ring-blue-500", text: "text-blue-600" },
];

const QUICK_AMOUNTS = [29, 55, 110, 275];

const RECENTS = [
    { name: "Mama", number: "082 555 1234", network: "Vodacom" },
    { name: "My Wifi Router", number: "071 333 9988", network: "MTN" }
];

export default function AirtimePage() {
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState(NETWORKS[0]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Auto-format logic (optional hook placeholder)
  const handleAmountChange = (e) => {
    // prevent negative numbers
    const val = e.target.value;
    if (val >= 0) setAmount(val);
  };

  async function handleBuy() {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  }

  // Reset if they want to buy again
  const reset = () => {
      setSuccess(false);
      setAmount("");
      setPhone("");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 relative overflow-x-hidden">

      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-emerald-200/20 rounded-full blur-[120px] mix-blend-multiply opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-200/20 rounded-full blur-[120px] mix-blend-multiply opacity-50" />
      </div>

      {/* NAVIGATION */}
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
            <span className="font-bold text-slate-900">Airtime</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        
        {/* SUCCESS OVERLAY */}
        {success && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl scale-100 animate-in zoom-in-95 duration-200 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Purchase Successful!</h3>
                    <p className="text-slate-500 mb-6">You successfully sent <span className="font-bold text-slate-900">R{amount}</span> to <span className="font-bold text-slate-900">{phone}</span>.</p>
                    <button onClick={reset} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors">
                        Done
                    </button>
                </div>
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT: FORM SECTION */}
          <div className="lg:col-span-7 space-y-8 animate-in slide-in-from-bottom-4 duration-700">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
                Top up in seconds.
              </h1>
              <p className="text-lg text-slate-500 max-w-md leading-relaxed">
                Connect instantly to all major South African networks. Zero service fees.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/40 p-2">
                <div className="p-6 space-y-8">
                    
                    {/* 1. Network Selector */}
                    <div className="space-y-3">
                        <label className="text-xs uppercase tracking-wider font-bold text-slate-400 ml-1">Select Network</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {NETWORKS.map((net) => (
                                <label key={net.id} className="cursor-pointer group relative">
                                    <input 
                                        type="radio" 
                                        name="network" 
                                        className="peer sr-only" 
                                        checked={selectedNetwork.id === net.id}
                                        onChange={() => setSelectedNetwork(net)}
                                    />
                                    <div className={`
                                        relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 
                                        transition-all duration-200 hover:bg-white hover:border-slate-300 hover:shadow-md
                                        peer-checked:bg-white ${net.border}
                                    `}>
                                        <div className={`w-3 h-3 rounded-full mb-2 ${net.color} shadow-sm`}></div>
                                        <span className="text-sm font-bold text-slate-700 group-hover:text-slate-900">{net.name}</span>
                                        {selectedNetwork.id === net.id && (
                                            <div className="absolute top-2 right-2 text-emerald-500">
                                                <CheckCircle2 className="w-4 h-4" />
                                            </div>
                                        )}
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 2. Phone Input */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-xs uppercase tracking-wider font-bold text-slate-400 ml-1">Phone Number</label>
                            
                            {/* Recent Popover Mock */}
                            <div className="group relative">
                                <button className="text-xs font-bold text-emerald-600 flex items-center gap-1 hover:text-emerald-700">
                                    <History className="w-3 h-3" /> Recent
                                </button>
                                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 hidden group-hover:block z-20">
                                    <div className="text-[10px] uppercase text-slate-400 font-bold px-2 py-1">Select Recent</div>
                                    {RECENTS.map((r, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => { setPhone(r.number); setSelectedNetwork(NETWORKS.find(n => n.name === r.network)) }}
                                            className="w-full text-left flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-slate-900">{r.name}</div>
                                                    <div className="text-[10px] text-slate-500">{r.network}</div>
                                                </div>
                                            </div>
                                            <ChevronRight className="w-3 h-3 text-slate-300" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <Smartphone className="w-5 h-5" />
                            </div>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="082 123 4567"
                                className="w-full py-4 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-lg font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>
                    </div>

                    {/* 3. Amount */}
                    <div className="space-y-3">
                        <label className="text-xs uppercase tracking-wider font-bold text-slate-400 ml-1">Amount (ZAR)</label>
                        
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R</div>
                            <input
                                type="number"
                                value={amount}
                                onChange={handleAmountChange}
                                placeholder="0.00"
                                className="w-full py-4 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-lg font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>
                        
                        {/* Quick Amounts */}
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {QUICK_AMOUNTS.map((amt) => (
                                <button
                                    key={amt}
                                    onClick={() => setAmount(amt)}
                                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all whitespace-nowrap"
                                >
                                    R{amt}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        onClick={handleBuy}
                        disabled={!amount || !phone || loading}
                        className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-lg shadow-xl shadow-slate-900/10 hover:shadow-emerald-500/20 hover:bg-emerald-600 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Zap className="w-5 h-5" />}
                        {loading ? "Processing..." : "Buy Airtime"}
                    </button>
                    
                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Secure payments via Kundi Wallet</span>
                    </div>

                </div>
            </div>
          </div>

          {/* RIGHT: RECEIPT / PREVIEW */}
          <div className="lg:col-span-5 relative hidden lg:block animate-in slide-in-from-right-8 duration-700 delay-200">
            <div className="sticky top-24">
                {/* Decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[100%] bg-gradient-to-tr from-emerald-100 to-blue-100 blur-3xl rounded-full -z-10 opacity-60"></div>

                <div className="relative bg-white rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
                    
                    {/* Card Header (Network Color) */}
                    <div className={`h-32 w-full transition-colors duration-500 ${selectedNetwork.color} relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
                        
                        <div className="absolute bottom-6 left-8 text-white">
                            <div className="text-xs font-medium opacity-80 uppercase tracking-wider mb-1">Preview</div>
                            <div className="text-3xl font-bold">{selectedNetwork.name}</div>
                        </div>

                        <div className="absolute top-6 right-8">
                            <Signal className="text-white/80 w-6 h-6" />
                        </div>
                    </div>

                    {/* Receipt Body */}
                    <div className="p-8 space-y-6">
                        <div className="flex justify-between items-end border-b border-slate-100 pb-6">
                            <div>
                                <div className="text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">To Number</div>
                                <div className="text-xl font-mono font-bold text-slate-800 tracking-tight">
                                    {phone || "--- --- ----"}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">Amount</div>
                                <div className={`text-3xl font-extrabold ${selectedNetwork.text}`}>
                                    R{amount || "0"}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Service Fee</span>
                                <span className="text-emerald-600 font-bold">Free</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Points Earned</span>
                                <span className="text-slate-900 font-bold">+ {amount ? Math.floor(amount * 0.1) : 0} pts</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total Debit</span>
                                <span className="text-slate-900 font-bold">R{amount || "0.00"}</span>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-4 flex gap-3 items-start">
                            <div className="p-1.5 bg-white rounded-full border border-slate-200 shadow-sm mt-0.5">
                                <Zap className="w-3 h-3 text-slate-400" />
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Airtime is loaded instantly. You will receive an SMS confirmation from {selectedNetwork.name} immediately after payment.
                            </p>
                        </div>
                    </div>

                    {/* Receipt Tear Line Visual */}
                    <div className="absolute bottom-0 w-full">
                         <div className="h-4 bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:20px_20px] rotate-180"></div>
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