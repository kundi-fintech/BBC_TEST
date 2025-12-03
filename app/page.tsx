"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Banknote,
  Wallet,
  Send,
  ShieldCheck,
  Sparkles,
  Globe,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Lock,
  ChevronDown,
  HeartHandshake,
  Smartphone,
  CheckCircle2,
  Menu,
  X,
  ArrowUpRight
} from "lucide-react";

/* --- CURRENCY DATA (MOCK) --- */
const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", rateToUSD: 1.0, description: "Bank Account / Card" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦", rateToUSD: 0.054, description: "Bank Account / Card" },
  { code: "ZWL", name: "Zimbabwe Dollar", symbol: "Z$", flag: "🇿🇼", rateToUSD: 0.003, description: "Mobile Money (e.g., EcoCash)" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", flag: "🇰🇪", rateToUSD: 0.0075, description: "Mobile Money (e.g., M-Pesa)" },
];

const findCurrency = (code) => CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];

/* --- RATE CALCULATOR COMPONENT --- */
const RateCalculator = () => {
  const [sendAmount, setSendAmount] = useState(1000);
  const [fromCode, setFromCode] = useState("USD");
  const [toCode, setToCode] = useState("ZWL");
  const [feePercentage] = useState(0.005);

  const { from, to, receiveAmount, effectiveRate, feeAmount } = useMemo(() => {
    const from = findCurrency(fromCode);
    const to = findCurrency(toCode);

    const fee = sendAmount * feePercentage;
    const netSendAmount = sendAmount - fee;

    const netUsdEquivalent = netSendAmount * from.rateToUSD;
    const receiveAmount = netUsdEquivalent / to.rateToUSD;

    return {
      from,
      to,
      receiveAmount: receiveAmount.toFixed(2),
      effectiveRate: (from.rateToUSD / to.rateToUSD).toFixed(4),
      feeAmount: fee.toFixed(2),
    };
  }, [sendAmount, fromCode, toCode, feePercentage]);

  const CurrencySelector = ({ currentCode, setCode, label }) => (
    <div className="relative group">
      <label className="block text-[10px] uppercase tracking-wider font-semibold text-slate-500 mb-1.5 ml-1">{label}</label>
      <div className="relative bg-white border border-slate-200 rounded-2xl shadow-sm group-hover:border-emerald-400 transition-all duration-300 overflow-hidden">
        <select
          value={currentCode}
          onChange={(e) => setCode(e.target.value)}
          className="appearance-none w-full py-3.5 pl-4 pr-10 bg-transparent text-lg font-bold text-slate-900 focus:outline-none cursor-pointer z-10 relative"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
               {c.code}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none z-0">
            <span className="text-2xl mr-2 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all">{findCurrency(currentCode).flag}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Input Section */}
      <div className="bg-white rounded-3xl p-1 shadow-sm border border-slate-100">
        <div className="space-y-4 p-5">
            
          <div className="grid grid-cols-2 gap-4">
            <CurrencySelector currentCode={fromCode} setCode={setFromCode} label="You send" />
            <div className="flex flex-col justify-end">
                 <div className="relative bg-slate-50 border border-slate-200 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">{from.symbol}</span>
                    <input
                        id="send"
                        type="number"
                        value={sendAmount}
                        onChange={(e) => setSendAmount(Number(e.target.value) > 0 ? Number(e.target.value) : 0)}
                        className="w-full py-3.5 pl-8 pr-4 bg-transparent text-right text-lg font-bold text-slate-900 focus:outline-none placeholder-slate-300"
                    />
                 </div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dashed border-slate-200"></div>
            </div>
            <div className="relative bg-emerald-50 text-emerald-600 rounded-full p-1.5 border border-emerald-100">
                <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CurrencySelector currentCode={toCode} setCode={setToCode} label="They receive" />
             <div className="flex flex-col justify-end">
                 <div className="relative bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600/70 font-medium">{to.symbol}</span>
                    <div className="w-full py-3.5 pl-8 pr-4 text-right text-lg font-bold text-emerald-700">
                        {receiveAmount}
                    </div>
                 </div>
            </div>
          </div>

        </div>
      </div>

      {/* Breakdown */}
      <div className="px-4 py-3 bg-slate-50/80 rounded-2xl border border-slate-100 backdrop-blur-sm space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Exchange Rate</span>
          <span className="font-semibold text-slate-700 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">1 {from.code} = {effectiveRate} {to.code}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
           <span className="text-slate-500 flex items-center gap-1">
             Service Fee 
             <span className="bg-emerald-100 text-emerald-700 text-[10px] px-1 rounded font-bold">LOW</span>
           </span>
           <span className="font-medium text-slate-900">- {from.symbol}{feeAmount}</span>
        </div>
        <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200/50">
           <span className="text-slate-500">Arrival Time</span>
           <span className="font-bold text-emerald-600 flex items-center gap-1">
             <Sparkles className="w-3 h-3" /> Instantly
           </span>
        </div>
      </div>

      <button className="group w-full py-4 rounded-2xl bg-[#0F172A] text-white font-bold text-lg hover:bg-emerald-600 transition-all duration-300 shadow-xl shadow-slate-900/10 hover:shadow-emerald-500/20 active:scale-[0.98] flex items-center justify-center gap-2">
        Send Money Now
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
      
      <p className="text-center text-[10px] text-slate-400 font-medium">
        Encrypted & Secure • Regulated Entity
      </p>
    </div>
  );
};

/* --- STAT ITEM COMPONENT --- */
const StatItem = ({ label, value }) => (
  <div className="flex flex-col md:items-start items-center text-center md:text-left">
    <div className="text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-slate-800 to-slate-600 tracking-tight">{value}</div>
    <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-1">{label}</div>
  </div>
);

/* --- MAIN PAGE COMPONENT --- */
export default function Home() {
  const router = useRouter();
  
  // --- STATE DEFINITIONS ---
  // These were likely missing in your previous paste
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null); // This is the ref causing your error

  // --- CLICK OUTSIDE LOGIC ---
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  const PRODUCTS = [
    { name: "Remittance", slug: "kundi_remittance", icon: Send, desc: "Instant transfers" },
    { name: "Kundi Card", slug: "kundi_card", icon: CreditCard, desc: "Virtual & Physical" },
    { name: "KundiPay", slug: "kundi_pay", icon: Banknote, desc: "Scan to pay" },
    { name: "Funeral Cover", slug: "kundi_funeralcover", icon: HeartHandshake, desc: "Family protection" },
    { name: "Instant Loan", slug: "kundi_instantloan", icon: Sparkles, desc: "Get liquidity" },
    { name: "KundiSave", slug: "kundi_save", icon: Globe, desc: "High yield savings" },
    { name: "Kundi Airtime", slug: "kundi_airtime", icon: Smartphone, desc: "Top up instantly" },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 overflow-x-hidden">
      
      {/* AMBIENT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-emerald-200/20 rounded-full blur-[120px] mix-blend-multiply opacity-50 animate-pulse" style={{animationDuration: '10s'}} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-200/20 rounded-full blur-[120px] mix-blend-multiply opacity-50" />
      </div>

      {/* FLOATING NAV (Updated) */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50 transition-all duration-300">
        <div className="rounded-full bg-white/90 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-5 py-3 flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
            <div className="relative h-9 w-9 rounded-full bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-400 opacity-20"></div>
              <span className="font-extrabold text-white text-sm relative z-10">K</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Kundi</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full border border-slate-200/50">
             <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                    className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all flex items-center gap-1.5"
                >
                    Products <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isProductsDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {/* Mega Menu Dropdown */}
                {isProductsDropdownOpen && (
                <div className="absolute top-[140%] left-1/2 -translate-x-1/2 w-[600px] rounded-3xl shadow-2xl bg-white border border-slate-100 p-6 z-50 animate-in fade-in zoom-in-95 duration-200">
                     <div className="grid grid-cols-2 gap-2">
                        {PRODUCTS.map((p) => (
                            <Link 
                                key={p.slug} 
                                href={`/products/${p.slug}`}
                                onClick={() => setIsProductsDropdownOpen(false)}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50/50 transition-colors group"
                            >
                                <div className="h-10 w-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-white group-hover:border-emerald-200 transition-colors">
                                    <p.icon className="w-5 h-5 text-slate-500 group-hover:text-emerald-600" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-slate-900">{p.name}</div>
                                    <div className="text-xs text-slate-500">{p.desc}</div>
                                </div>
                            </Link>
                        ))}
                     </div>
                </div>
                )}
            </div>
            <Link href="#features" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all">Why Us</Link>
            
            {/* ADDED ABOUT US LINK */}
            <Link href="/about" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all">About Us</Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
             <Link href="/auth/login" className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors">
              Log in
            </Link>
            <Link href="/auth/signup" className="px-5 py-2.5 text-sm font-bold bg-slate-900 text-white rounded-full hover:bg-emerald-600 shadow-lg shadow-slate-900/20 hover:shadow-emerald-500/30 transition-all duration-300">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-4 animate-in slide-in-from-bottom-4 fade-in duration-700">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">Trusted by 50,000+ Africans</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-slate-900 leading-[1.1] animate-in slide-in-from-bottom-8 fade-in duration-700 delay-100">
                Financial freedom <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">without borders.</span>
              </h1>

              <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-in slide-in-from-bottom-8 fade-in duration-700 delay-200">
                The super-app for your money. Send cash instantly to Zimbabwe & Kenya, save in USD, and access credit when you need it most.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-300">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-600 text-white font-bold text-lg hover:bg-emerald-500 hover:scale-105 transition-all duration-300 shadow-xl shadow-emerald-600/30"
                >
                  Create Free Account
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-slate-700 border border-slate-200 font-bold text-lg hover:bg-slate-50 transition-all duration-300"
                >
                  See how it works
                </Link>
              </div>

              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Trust Badges Mockup */}
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-semibold text-slate-500">Bank Grade Security</span>
                 </div>
                 <div className="h-4 w-px bg-slate-300"></div>
                 <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-semibold text-slate-500">Global Rails</span>
                 </div>
              </div>
            </div>

            {/* Right Content - The "Widget" */}
            <div className="lg:col-span-5 relative lg:block animate-in zoom-in-95 fade-in duration-1000 delay-300">
               {/* Decorative blobs behind calculator */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-200/40 to-blue-200/40 blur-3xl rounded-full -z-10"></div>
               
               <div className="relative bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2.5rem] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.1)] p-8 ring-1 ring-slate-900/5">
                 <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Send Money</h3>
                        <p className="text-xs text-slate-500 font-medium">Best rates in the market today.</p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 rounded-full border border-green-200 flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></div>
                        <span className="text-[10px] font-bold text-green-700 tracking-wide">LIVE</span>
                    </div>
                 </div>
                 <RateCalculator />
               </div>
               
               {/* Floating Elements for depth */}
               <div className="absolute -right-8 top-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-bounce" style={{animationDuration: '3s'}}>
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Wallet className="w-5 h-5 text-blue-600" />
                     </div>
                     <div>
                        <div className="text-xs text-slate-500 font-medium">Balance</div>
                        <div className="text-sm font-bold text-slate-900">$2,450.00</div>
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </header>

      {/* STATS STRIP */}
      <div className="border-y border-slate-200 bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <StatItem value="$12M+" label="Processed Volume" />
                <StatItem value="14+" label="African Corridors" />
                <StatItem value="50k+" label="Happy Users" />
                <StatItem value="< 60s" label="Transfer Speed" />
            </div>
        </div>
      </div>

      {/* BENTO GRID PRODUCTS */}
      <section id="products" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">Everything you need.<br/>All in one app.</h2>
            <p className="text-lg text-slate-500 leading-relaxed">We replaced the bank branch with code. Lower fees, faster service, and products designed for your real life needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-auto gap-6">
            
            {/* Feature 1: Remittance (Large) */}
            <div className="md:col-span-2 relative group overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-b from-emerald-50 to-transparent rounded-bl-full -z-0 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="p-10 relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                            <Send className="w-7 h-7 text-emerald-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">Instant Remittance</h3>
                        <p className="text-slate-500 max-w-md text-lg">Send money home instantly. We connect directly to EcoCash, M-Pesa, and local bank accounts so your family never waits.</p>
                    </div>
                    <div className="mt-8 flex items-center gap-4">
                        <div className="flex -space-x-3">
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs">🇿🇼</div>
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs">🇰🇪</div>
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs">🇿🇦</div>
                        </div>
                        <span className="text-sm font-semibold text-emerald-600">+11 more countries</span>
                    </div>
                </div>
            </div>

            {/* Feature 2: The Card (Tall/Dark) */}
            <div className="md:row-span-2 relative overflow-hidden rounded-[2.5rem] bg-[#0F172A] text-white shadow-2xl p-8 flex flex-col group">
                 <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-800 to-transparent opacity-50"></div>
                 
                 <div className="relative z-10 mb-8">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                        <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">The Kundi Card</h3>
                    <p className="text-slate-400">Virtual for online shopping. Physical for the real world.</p>
                 </div>

                 {/* 3D Card Visual */}
                 <div className="relative w-full h-48 mt-auto perspective-1000">
                    <div className="absolute inset-x-0 bottom-[-20px] h-48 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 shadow-2xl border-t border-white/20 p-5 flex flex-col justify-between transform group-hover:-translate-y-4 transition-transform duration-500 rotate-x-12">
                         <div className="flex justify-between items-start">
                             <span className="font-bold tracking-widest text-white/90">Kundi</span>
                             <div className="w-8 h-5 rounded bg-yellow-400/80"></div> 
                         </div>
                         <div className="space-y-2">
                             <div className="flex gap-2 text-white/60 font-mono text-sm">
                                 <span>••••</span><span>••••</span><span>••••</span><span>4291</span>
                             </div>
                             <div className="flex justify-between items-end">
                                 <span className="text-xs text-white/60 uppercase">M. Dube</span>
                                 <span className="font-bold italic text-white/80">VISA</span>
                             </div>
                         </div>
                    </div>
                 </div>
            </div>

            {/* Feature 3: Savings */}
            <div className="p-8 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 hover:border-indigo-200 transition-colors">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <span className="bg-indigo-200/50 text-indigo-700 px-2 py-1 rounded text-xs font-bold">6% APY</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Kundi Save</h3>
                <p className="text-slate-500 text-sm">Earn dollar interest on your savings. Withdraw anytime.</p>
            </div>

            {/* Feature 4: Funeral Cover */}
            <div className="p-8 rounded-[2.5rem] bg-orange-50 border border-orange-100 hover:border-orange-200 transition-colors">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-orange-600 mb-4">
                    <HeartHandshake className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-2">Funeral Cover</h3>
                 <p className="text-slate-500 text-sm">Protect your family back home starting from just $2/month.</p>
            </div>

            {/* Feature 5: Loans */}
            <div className="md:col-span-2 p-10 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8 hover:shadow-lg transition-all">
                <div className="flex-1">
                     <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-700 mb-6">
                        <Sparkles className="w-6 h-6" />
                     </div>
                     <h3 className="text-2xl font-bold text-slate-900 mb-2">Instant Micro-Loans</h3>
                     <p className="text-slate-500">Short on cash? Get an instant advance based on your transaction history. No paperwork, just instant liquidity.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 w-full md:w-64">
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Loan Limit</span>
                        <span className="font-bold text-slate-900">$500.00</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                        <div className="bg-emerald-500 h-2 rounded-full w-[70%]"></div>
                    </div>
                    <button className="w-full py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">Check Eligibility</button>
                </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY US / TRUST */}
      <section id="features" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-900/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Bank-grade security.<br /><span className="text-emerald-400">Built for trust.</span></h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">We don't cut corners with your money. Kundi uses the same encryption standards as the world's largest banks.</p>
              
              <div className="space-y-6">
                 {[
                    { title: "Biometric Lock", desc: "FaceID & Fingerprint security by default." },
                    { title: "Real-time Alerts", desc: "Know exactly where your money is, every second." },
                    { title: "24/7 Human Support", desc: "Chat with us on WhatsApp anytime." }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                        <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">{item.title}</h4>
                            <p className="text-slate-400 text-sm">{item.desc}</p>
                        </div>
                    </div>
                 ))}
              </div>
            </div>

            <div className="relative">
               <div className="aspect-square rounded-full border border-slate-700/50 flex items-center justify-center relative bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl">
                  <div className="absolute inset-0 rounded-full bg-emerald-500/5 animate-pulse"></div>
                  <Lock className="w-24 h-24 text-emerald-400" />
                  
                  {/* Orbiting Elements */}
                  <div className="absolute w-full h-full animate-spin-slow" style={{animationDuration: '10s'}}>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-800 p-2 rounded-lg border border-slate-700 shadow-lg">
                         <ShieldCheck className="w-6 h-6 text-emerald-400" />
                      </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US TEASER (NEWLY ADDED) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">Our Mission</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
                Financial dignity for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">everyone.</span>
              </h2>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                We believe high-end financial tools shouldn't be reserved for the wealthy. Kundi is building the digital infrastructure to bring world-class banking, savings, and credit to the communities that need them most.
              </p>
              
              <div className="flex gap-4">
                 <Link href="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all">
                    Read our Story <ArrowRight className="w-4 h-4" />
                 </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4 mt-8">
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                     <div className="text-3xl font-extrabold text-slate-900 mb-1">100%</div>
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Black Owned</div>
                  </div>
                  <div className="bg-emerald-600 p-6 rounded-3xl border border-emerald-500 text-white shadow-xl shadow-emerald-200">
                     <div className="text-3xl font-extrabold mb-1">Zero</div>
                     <div className="text-xs font-bold text-emerald-200 uppercase tracking-wider">Hidden Fees</div>
                  </div>
               </div>
               <div className="space-y-4">
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                     <div className="text-3xl font-extrabold text-slate-900 mb-1">24/7</div>
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Human Support</div>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 text-white shadow-xl">
                     <div className="text-3xl font-extrabold mb-1">Safe</div>
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Bank Grade</div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center">
                        <span className="font-bold text-white text-xs">K</span>
                    </div>
                    <span className="text-xl font-bold text-slate-900">Kundi</span>
                </div>
                <p className="text-sm text-slate-500 mb-6">
                    Making financial prosperity accessible to every African household.
                </p>
                <div className="flex gap-4">
                    {/* Social icons placeholders */}
                    <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors"></div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors"></div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors"></div>
                </div>
            </div>
            
            <div>
                <h4 className="font-bold text-slate-900 mb-4">Product</h4>
                <ul className="space-y-3 text-sm text-slate-500">
                    <li><a href="#" className="hover:text-emerald-600">Remittance</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Virtual Card</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Savings</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Loans</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-slate-900 mb-4">Company</h4>
                <ul className="space-y-3 text-sm text-slate-500">
                    <li><a href="#" className="hover:text-emerald-600">About Us</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Careers</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Press</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Contact</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
                <ul className="space-y-3 text-sm text-slate-500">
                    <li><a href="#" className="hover:text-emerald-600">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-emerald-600">Licenses</a></li>
                </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Kundi Financial Technologies. All rights reserved.</p>
            <p>Kundi is a financial technology company, not a bank. Banking services provided by our regulated partners.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}