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
} from "lucide-react";

/* --- CURRENCY DATA (MOCK) --- */
const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", rateToUSD: 1.0, description: "Bank Account / Card" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦", rateToUSD: 0.054, description: "Bank Account / Card" },
  { code: "ZWL", name: "Zimbabwe Dollar", symbol: "Z$", flag: "🇿🇼", rateToUSD: 0.003, description: "Mobile Money (e.g., EcoCash)" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", flag: "🇰🇪", rateToUSD: 0.0075, description: "Mobile Money (e.g., M-Pesa)" },
];

const findCurrency = (code) => CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];

/* --- RATE CALCULATOR --- (unchanged) */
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
    <div className="relative">
      <label className="absolute -top-2 left-4 px-1 text-xs font-medium text-gray-500 bg-white z-10">{label}</label>
      <select
        value={currentCode}
        onChange={(e) => setCode(e.target.value)}
        className="appearance-none w-full p-3 pr-10 border border-gray-300 rounded-lg text-lg font-bold text-gray-900 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-white shadow-sm cursor-pointer"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.flag} {c.code} - {c.name}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
      <p className="text-xs text-gray-500 mt-1 pl-1">{findCurrency(currentCode).description}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="flex-1">
          <CurrencySelector currentCode={fromCode} setCode={setFromCode} label="You Send From" />
        </div>
        <div className="flex-1">
          <CurrencySelector currentCode={toCode} setCode={setToCode} label="Recipient Receives In" />
        </div>
      </div>

      <div className="relative rounded-lg shadow-md">
        <label htmlFor="send" className="absolute -top-2 left-4 px-1 text-xs font-medium text-emerald-600 bg-gray-100 z-10">
          Amount to Send ({from.code})
        </label>
        <div className="flex items-center">
          <span className="pl-4 text-xl font-bold text-gray-900">{from.symbol}</span>
          <input
            id="send"
            type="number"
            value={sendAmount}
            onChange={(e) => setSendAmount(Number(e.target.value) > 0 ? Number(e.target.value) : 0)}
            className="w-full p-3 pl-2 border-none rounded-r-lg text-xl font-bold text-gray-900 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-100"
          />
        </div>
      </div>

      <div className="text-xs text-gray-600 space-y-2 border-y border-gray-200 py-3">
        <div className="flex justify-between">
          <span className="font-medium">Kundi Fee ({feePercentage * 100}%)</span>
          <span className="font-bold text-red-600">- {from.symbol}{feeAmount}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Exchange Rate</span>
          <span className="font-bold text-emerald-600">1 {from.code} = {effectiveRate} {to.code}</span>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className="font-medium flex items-center gap-1 text-gray-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Crypto Rail Used (e.g., USDC)
          </span>
          <span className="font-bold text-emerald-600 text-xs uppercase">Instant Settlement</span>
        </div>
      </div>

      <div className="relative rounded-xl bg-emerald-500/10 p-4 border border-emerald-300">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-emerald-800">Total Recipient Receives</label>
          <span className="font-bold text-lg text-emerald-700">{to.code}</span>
        </div>
        <div className="text-4xl font-extrabold text-emerald-900 mt-1">
          {to.symbol} {receiveAmount}
        </div>
      </div>

      <button className="w-full px-6 py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-gray-900/30 hover:shadow-emerald-500/50">
        Send {from.symbol}{sendAmount} Now
      </button>
    </div>
  );
};

/* --- SUB COMPONENTS --- */
const StatItem = ({ label, value }) => (
  <div className="flex-1 min-w-[140px]">
    <div className="text-3xl font-bold text-gray-900 tracking-tight">{value}</div>
    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium mt-1">{label}</div>
  </div>
);

const FeatureRow = ({ title, desc }) => (
  <div className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200">
    <div className="mt-1 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
    <div>
      <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed mt-1">{desc}</p>
    </div>
  </div>
);

/* --- MAIN PAGE --- */
export default function Home() {
  const router = useRouter();
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // product list (slugs must match your folder names in /app/products/<slug>/page.tsx)
  const PRODUCTS = [
    { name: "Remittance", slug: "remittance", icon: Send },
    { name: "Kundi Card", slug: "card", icon: CreditCard },
    { name: "KundiPay", slug: "Kundipay", icon: Banknote },
    { name: "Funeral Cover", slug: "funeral-cover", icon: HeartHandshake },
    { name: "Instant Loan", slug: "instant-loan", icon: Sparkles },
    { name: "KundiSave", slug: "Kundistore", icon: Globe },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900 antialiased selection:bg-emerald-500/30 selection:text-emerald-900 overflow-x-hidden">
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-[120px]" />
      </div>

      {/* FLOATING NAV */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
        <div className="rounded-full border border-gray-200 bg-white/80 backdrop-blur-xl shadow-xl shadow-gray-200/50 px-6 py-3 flex items-center justify-between">

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <span className="font-bold text-white text-xs">M</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">Kundi</span>
          </div>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                className="hover:text-emerald-500 transition-colors flex items-center gap-1 font-medium"
              >
                Products <ChevronDown className={`w-3 h-3 transition-transform ${isProductsDropdownOpen ? "rotate-180" : "rotate-0"}`} />
              </button>

              {isProductsDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-48 rounded-lg shadow-xl bg-white border border-gray-200 py-1 z-50 overflow-hidden">
                  {PRODUCTS.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setIsProductsDropdownOpen(false)}
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <a href="#features" className="hover:text-emerald-500 transition-colors">Why Us</a>
            <a href="#corridors" className="hover:text-emerald-500 transition-colors">Rates</a>
          </div>

          {/* Auth */}
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-[#1E6A67] border border-[#1E6A67] rounded hover:bg-[#E9F6F5]">
              Login
            </Link>
            <Link href="/auth/signup" className="px-4 py-2 text-sm font-semibold bg-[#C84F2F] text-white rounded shadow hover:bg-[#b7462a]">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="container mx-auto px-6 lg:px-16 pt-10 pb-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Move money with confidence.
              <span className="block text-[#C84F2F]">Built for African communities.</span>
            </h1>

            <p className="text-lg text-[#243335] max-w-xl leading-relaxed">
              Kundi is the money app for workers and families — instant cross-border
              transfers, a secure wallet, smart savings, quick loans and affordable
              cover. Local insight, modern rails.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <div className="px-4 py-2 rounded-full bg-white/60 backdrop-blur border border-[#E2D8C9] text-sm flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#1E6A67]" />
                Trusted & Secure
              </div>
              <div className="px-4 py-2 rounded-full bg-white/60 backdrop-blur border border-[#E2D8C9] text-sm flex items-center gap-2">
                <Send className="h-4 w-4 text-[#C84F2F]" />
                Instant Transfers
              </div>
              <div className="px-4 py-2 rounded-full bg-white/60 backdrop-blur border border-[#E2D8C9] text-sm flex items-center gap-2">
                <Wallet className="h-4 w-4 text-[#E6B325]" />
                Low Fees, No Surprises
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-3 bg-[#C84F2F] text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-[#b7462a] transition"
              >
                Create your account
                <svg className="h-4 w-4 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/auth/login"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-[#D8CEC0] bg-white text-sm hover:bg-[#F7F2EA] transition"
              >
                Login
              </Link>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <div className="flex items-center gap-2 rounded-full bg-white border px-3 py-2 shadow-sm">
                <div className="text-sm font-medium">South Africa</div>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-white border px-3 py-2 shadow-sm">
                <div className="text-sm font-medium">Zimbabwe</div>
              </div>

              <div className="text-sm text-[#315957] ml-2">Fast, affordable cross-border transfers</div>
            </div>
          </div>

          {/* RIGHT SIDE — RATE CALCULATOR */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <div className="relative group perspective-1000">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>

                <div className="relative rounded-3xl bg-white backdrop-blur-sm border border-gray-300 shadow-2xl p-1 overflow-hidden">
                  <div className="h-14 px-6 border-b border-gray-200 flex items-center justify-between bg-gray-50">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-400/50 border border-red-500/50"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-400/50 border border-yellow-500/50"></div>
                      <div className="h-3 w-3 rounded-full bg-green-400/50 border border-green-500/50"></div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      LIVE RATES
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                      <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Your Wallet Balance</div>
                        <div className="text-2xl font-mono text-gray-900">ZAR 24,500.00</div>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shadow-inner">
                        <Wallet className="w-5 h-5 text-emerald-500" />
                      </div>
                    </div>

                    <div className="bg-gray-100 rounded-xl p-4 shadow-inner">
                      <RateCalculator />
                    </div>

                    <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
                      <span>Secure 256-bit encryption</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* STATS STRIP */}
      <div className="w-full border-y border-gray-200 bg-white py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8 text-center md:text-left">
          <StatItem label="Total Volume" value="$12M+" />
          <StatItem label="Active Users" value="50k+" />
          <StatItem label="Corridors" value="14 Countries" />
          <StatItem label="Avg. Speed" value="< 60s" />
        </div>
      </div>

      {/* PRODUCTS / SERVICES */}
      <section id="products" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="mb-16 md:flex md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">Complete financial control.</h2>
              <p className="text-gray-600 text-lg">Every tool you need to manage your money across borders, built into one seamless interface.</p>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 text-emerald-600 hover:text-emerald-500 transition-colors font-semibold">
              See all features <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <Link href="/products/remittance" className="md:col-span-2 group relative rounded-3xl bg-white border border-gray-200 p-8 overflow-hidden shadow-lg hover:shadow-xl hover:border-emerald-300 transition-all duration-500">
              <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] group-hover:bg-emerald-500/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-300 flex items-center justify-center mb-6">
                  <Send className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Instant Cross-Border Remittance</h3>
                <p className="text-gray-600 max-w-md">Send money to mobile money wallets and bank accounts instantly. We use direct rails to ensure your money arrives in seconds, not days.</p>
              </div>
              <div className="absolute bottom-6 right-6 opacity-5 group-hover:opacity-10 transition-all duration-500">
                <Globe className="w-24 h-24 text-gray-800" />
              </div>
            </Link>

            {/* Tall Card */}
            <Link href="/products/card" className="md:row-span-2 group relative rounded-3xl bg-gray-900 border border-gray-700 p-8 overflow-hidden shadow-2xl hover:border-blue-500/50 transition-all duration-500 text-white">
              <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-gray-950 to-transparent"></div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center mb-6">
                <CreditCard className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">The Kundi Card</h3>
              <p className="text-gray-400 mb-8">A virtual and physical card for your global lifestyle. Spend your balance anywhere Visa is accepted.</p>
              <div className="relative h-48 w-full mt-auto">
                <div className="absolute inset-x-4 bottom-[-40px] h-48 bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl border-t border-white/20 shadow-2xl rotate-[-6deg] group-hover:rotate-0 group-hover:bottom-[-20px] transition-all duration-500"></div>
                <div className="absolute inset-x-4 bottom-[-20px] h-48 bg-gradient-to-r from-emerald-600 to-teal-800 rounded-xl border-t border-white/20 shadow-2xl rotate-[6deg] group-hover:rotate-0 group-hover:bottom-0 transition-all duration-500 flex flex-col p-4 justify-between">
                  <div className="text-right font-bold italic text-white/20 text-xl">VISA</div>
                  <div className="text-xs font-mono text-emerald-100/60">•••• 4242</div>
                </div>
              </div>
            </Link>

            {/* Small cards -- keep original styling, but link to pages */}
            <Link href="/products/Kundipay" className="group relative rounded-3xl bg-white border border-gray-200 p-8 overflow-hidden shadow-lg hover:shadow-xl hover:border-purple-300 transition-all duration-500">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-300 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Smart Savings</h3>
              <p className="text-gray-600 text-sm">Earn up to 6% APY on your Kundi Save pockets.</p>
            </Link>

            <Link href="/products/instant-loan" className="group relative rounded-3xl bg-white border border-gray-200 p-8 overflow-hidden shadow-lg hover:shadow-xl hover:border-yellow-300 transition-all duration-500">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-300 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Micro-Loans</h3>
              <p className="text-gray-600 text-sm">Access instant liquidity based on your transaction history.</p>
            </Link>

            <Link href="/products/funeral-cover" className="group relative rounded-3xl bg-white border border-gray-200 p-8 overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all duration-500">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-300 flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Family Funeral Cover</h3>
              <p className="text-gray-600 text-sm">Affordable, flexible cover that pays out instantly to your Kundi Wallet when you need it most.</p>
            </Link>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Bank-grade security.<br /><span className="text-gray-500">Built for trust.</span></h2>
              <div className="space-y-6">
                <FeatureRow title="Biometric Security" desc="FaceID and Fingerprint locking for all sensitive transactions." />
                <FeatureRow title="Real-time Notifications" desc="Instant alerts for every penny that moves in or out." />
                <FeatureRow title="24/7 Support" desc="Real humans, available on WhatsApp and In-app chat." />
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-full bg-white border border-gray-200 flex items-center justify-center relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_70%)]"></div>
                <div className="h-32 w-32 rounded-full border border-emerald-300 flex items-center justify-center animate-pulse bg-emerald-500/10">
                  <Lock className="w-12 h-12 text-emerald-600" />
                </div>
                <div className="absolute w-full h-full animate-[spin_10s_linear_infinite]">
                  <div className="absolute top-10 left-1/2 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_#10B981]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden bg-gray-900 text-white">
        <div className="absolute inset-0 bg-emerald-900/10 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Start moving money <br />the modern way.</h2>
          <Link href="/auth/signup" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-emerald-500 text-white text-lg font-bold shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-transform duration-300 hover:bg-emerald-600">
            Create Free Account
          </Link>
          <p className="mt-6 text-emerald-300 text-sm">No credit card required • Setup in 2 minutes</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
                <span className="font-bold text-white text-xs">M</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Kundi Money</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Licenses</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Contact</a>
            </div>
            <div className="text-gray-400 text-sm">© {new Date().getFullYear()} Kundi Financial Technologies.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
