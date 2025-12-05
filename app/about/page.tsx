"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Target,
  Heart,
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Send,
  CreditCard,
  Banknote,
  HeartHandshake,
  Sparkles,
  Globe,
  Smartphone
} from "lucide-react";

export default function AboutPage() {
  // --- NAVIGATION LOGIC (This was missing) ---
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  const PRODUCTS = [
    { name: "Remittance", slug: "remittance", icon: Send, desc: "Instant transfers" },
    { name: "Kundi Card", slug: "card", icon: CreditCard, desc: "Virtual & Physical" },
    { name: "KundiPay", slug: "Kundipay", icon: Banknote, desc: "Scan to pay" },
    { name: "Funeral Cover", slug: "funeral-cover", icon: HeartHandshake, desc: "Family protection" },
    { name: "Instant Loan", slug: "instant-loan", icon: Sparkles, desc: "Get liquidity" },
    { name: "KundiSave", slug: "Kundistore", icon: Globe, desc: "High yield savings" },
    { name: "Kundi Airtime", slug: "airtime", icon: Smartphone, desc: "Top up instantly" },
  ];
  // -------------------------------------------

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500/20 selection:text-emerald-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[40%] w-[70vw] h-[70vw] bg-emerald-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-teal-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
      </div>

      {/* FLOATING NAV (Updated with Logic) */}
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
            <Link href="/#features" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all">Why Us</Link>
            <Link href="/about" className="px-4 py-2 text-sm font-semibold text-slate-900 bg-white shadow-sm rounded-full transition-all">About Us</Link>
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

      {/* HEADER */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 md:py-48 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm mb-6">
            <span className="text-xs font-bold text-emerald-800 tracking-wide uppercase">Established 2023</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            We are building the<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">financial bridge.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Kundi exists to solve a simple problem: Moving money in Africa is too expensive, too slow, and too difficult. We are changing that with technology, empathy, and trust.
        </p>
      </div>

      {/* IMAGE GRID (PLACEHOLDERS) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-96">
            <div className="md:col-span-8 bg-slate-200 rounded-3xl overflow-hidden relative group">
                 {/* Replace with actual image of team/office */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                    <p className="text-white font-bold text-xl">Headquarters in Cape Town</p>
                    <p className="text-slate-300 text-sm">Where the magic happens.</p>
                 </div>
            </div>
            <div className="md:col-span-4 bg-emerald-900 rounded-3xl overflow-hidden relative flex items-center justify-center p-8 text-center">
                 <div>
                    <div className="text-6xl font-extrabold text-emerald-400 mb-2">14+</div>
                    <div className="text-emerald-100 font-medium">Countries Connected</div>
                 </div>
            </div>
        </div>
      </div>

      {/* VALUES SECTION */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard 
                icon={Users}
                title="Community First"
                desc="We don't build for 'users', we build for families. Every feature is designed to help our community prosper."
            />
            <ValueCard 
                icon={ShieldCheck}
                title="Radical Trust"
                desc="We operate with bank-grade security and total transparency. No hidden fees, ever."
            />
            <ValueCard 
                icon={Target}
                title="Innovation"
                desc="We use modern rails (Stablecoins, AI) to lower costs, passing those savings directly to you."
            />
        </div>
      </div>

      {/* THE STORY (TIMELINE) */}
      <div className="relative z-10 bg-white border-y border-slate-200 py-24">
         <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-16 text-center">Our Journey</h2>
            
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                
                <TimelineItem 
                    year="2023"
                    title="The Inception"
                    desc="Kundi was founded in Cape Town after realizing that migrant workers were losing up to 15% of their earnings in remittance fees."
                />
                <TimelineItem 
                    year="2024"
                    title="The Kundi Wallet"
                    desc="We launched our flagship multi-currency wallet, allowing users to hold ZAR and USD securely on their phones."
                />
                <TimelineItem 
                    year="2025"
                    title="Expansion"
                    desc="Now serving over 50,000 customers with Funeral Cover, Savings, and Instant Loans. The ecosystem is complete."
                />

            </div>
         </div>
      </div>

      {/* LEADERSHIP / TEAM TEASER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Built by Africans, for Africa.</h2>
            <p className="text-slate-500 mt-4">Our team comes from the very communities we serve.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
                   <div className="w-24 h-24 bg-slate-100 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden">
                        <UserIcon className="w-12 h-12 text-slate-300" />
                   </div>
                   <h3 className="font-bold text-slate-900 text-lg">Your Name</h3>
                   <p className="text-emerald-600 font-medium text-sm mb-4">Founder & CEO</p>
                   <p className="text-slate-500 text-sm">"I started Kundi to give my community the financial dignity they deserve."</p>
               </div>
               
               <div className="p-8 bg-slate-50 rounded-3xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                        <Heart className="w-8 h-8 text-emerald-500" />
                   </div>
                   <h3 className="font-bold text-slate-900 text-lg">Join our Mission</h3>
                   <p className="text-slate-500 text-sm mb-6 mt-2">We are always looking for talent.</p>
                   <Link href="#" className="text-sm font-bold text-emerald-600 hover:underline">View Careers</Link>
               </div>
          </div>
      </div>

      {/* FOOTER CTA */}
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl font-bold mb-8">Ready to move money better?</h2>
            <Link href="/auth/signup" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-emerald-500 text-white text-lg font-bold shadow-xl shadow-emerald-500/20 hover:scale-105 hover:bg-emerald-400 transition-all duration-300">
                Join Kundi Today
                <ArrowRight className="w-5 h-5" />
            </Link>
         </div>
      </div>

    </div>
  );
}

/* --- SUB COMPONENTS --- */

interface ValueCardProps {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    title: string;
    desc: string;
}

const ValueCard = ({ icon: Icon, title, desc }: ValueCardProps) => (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6">
            <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
    </div>
)

interface TimelineItemProps {
    year: string;
    title: string;
    desc: string;
}

const TimelineItem = ({ year, title, desc }: TimelineItemProps) => (
    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
        
        {/* Dot */}
        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-300 group-hover:bg-emerald-500 transition-colors shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
        </div>
        
        {/* Content */}
        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900">{title}</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{year}</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
)

interface UserIconProps {
    className?: string;
}

const UserIcon = ({className}: UserIconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
)