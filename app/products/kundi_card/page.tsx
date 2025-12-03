"use client";

import React, { useState } from "react";
import Link from "next/link";
import ProductSwitcher from "../../components/ProductSwitcher"; 
import {
  ArrowLeft,
  CreditCard,
  Globe,
  Lock,
  Smartphone,
  Zap,
  ShoppingBag,
  Wifi,
  MoreHorizontal,
  Eye,
  Snowflake,
  ShieldCheck,
  CheckCircle2,
  Banknote,
  ArrowRight
} from "lucide-react";

export default function KundiCardPage() {
  const [isFrozen, setIsFrozen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-500/20 selection:text-blue-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-60" />
      </div>

      {/* NAV */}
      <nav className="relative z-50 px-6 py-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors"
        >
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-blue-200 shadow-sm">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back
        </Link>
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20">
              <span className="font-extrabold text-white text-xs">K</span>
            </div>
            <span className="font-bold text-slate-900">Card</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* LEFT COLUMN: PITCH */}
            <div className="lg:col-span-5 space-y-10 animate-in slide-in-from-bottom-6 duration-700">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 shadow-sm mb-6">
                        <Globe className="w-3 h-3 text-blue-600" />
                        <span className="text-xs font-bold text-blue-800 tracking-wide uppercase">Global Visa Access</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                        The card that connects you to <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">the world.</span>
                    </h1>
                    <p className="text-xl text-slate-500 leading-relaxed">
                        Spend your Kundi wallet balance anywhere. Online shopping, grocery swipes, or salary deposits—all in one secure card powered by Access Bank.
                    </p>
                </div>

                <div className="space-y-6">
                    <FeatureRow 
                        icon={ShoppingBag} 
                        title="Shop Anywhere" 
                        desc="Accepted at millions of Visa merchants globally. From Pick n Pay to Netflix." 
                    />
                    <FeatureRow 
                        icon={Banknote} 
                        title="Salary Deposits" 
                        desc="Get your own unique account number. Receive your salary directly onto your card." 
                    />
                    <FeatureRow 
                        icon={Smartphone} 
                        title="Digital First" 
                        desc="Manage limits, freeze your card, and view PIN instantly from the Kundi App." 
                    />
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                    <Link href="/auth/signup" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white text-lg font-bold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-blue-600 transition-all duration-300">
                        Order Physical Card
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <div className="flex items-center gap-3 px-6 py-4 rounded-full border border-slate-200 bg-white shadow-sm">
                        <span className="text-sm font-bold text-slate-600">Virtual Card</span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase">Free</span>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: 3D CARD & APP SIMULATOR */}
            <div className="lg:col-span-7 relative flex justify-center lg:block">
                
                {/* Visual Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-200/40 to-indigo-200/40 blur-3xl rounded-full -z-10"></div>

                <div className="relative w-full max-w-md mx-auto">
                    
                    {/* --- THE 3D CARD --- */}
                    <div className="group perspective-1000 w-full aspect-[1.586/1] mb-12 relative z-20">
                        <div className={`
                            relative w-full h-full rounded-2xl shadow-2xl transition-all duration-700 transform-style-3d 
                            bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t border-white/20
                            group-hover:rotate-y-12 group-hover:rotate-x-12 group-hover:scale-105
                            flex flex-col justify-between p-6 overflow-hidden
                        `}>
                             {/* Noise Texture */}
                             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                             
                             {/* Glossy sheen */}
                             <div className="absolute -inset-full top-0 block h-[200%] w-1/2 -rotate-12 transform bg-gradient-to-r from-transparent to-white/10 opacity-0 group-hover:animate-shine" />

                             <div className="flex justify-between items-start relative z-10">
                                 <div className="flex items-center gap-2">
                                     <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 p-[1.5px]">
                                        <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                                            <span className="font-bold text-white text-[10px]">K</span>
                                        </div>
                                     </div>
                                     <span className="text-white font-bold tracking-wide text-sm">Kundi</span>
                                 </div>
                                 <Wifi className="text-white/50 w-6 h-6 rotate-90" />
                             </div>

                             <div className="flex items-center gap-4 relative z-10">
                                <div className="w-10 h-8 bg-yellow-400/80 rounded-md"></div>
                                <span className="text-white/40 font-mono text-xs">Contactless</span>
                             </div>

                             <div className="relative z-10">
                                <div className="font-mono text-white/90 text-lg md:text-xl tracking-widest shadow-black drop-shadow-md mb-2">
                                    •••• •••• •••• 4291
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="text-xs text-white/60 uppercase tracking-widest">
                                        THABO M. MOYO
                                    </div>
                                    <div className="font-bold text-white/90 italic text-xl">VISA</div>
                                </div>
                             </div>
                        </div>
                        
                        {/* Shadow underneath */}
                        <div className="absolute -bottom-10 left-10 right-10 h-10 bg-black/40 blur-xl rounded-full transform group-hover:scale-75 transition-transform duration-700"></div>
                    </div>

                    {/* --- THE APP CONTROLS (Floating below card) --- */}
                    <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-xl ring-1 ring-slate-900/5 relative z-10 -mt-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Card Controls</h3>
                            <div className="flex items-center gap-2 text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                Active
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <ControlBtn icon={Snowflake} label={isFrozen ? "Unfreeze" : "Freeze"} active={isFrozen} onClick={() => setIsFrozen(!isFrozen)} />
                            <ControlBtn icon={Eye} label="View Pin" />
                            <ControlBtn icon={Lock} label="Limits" />
                            <ControlBtn icon={MoreHorizontal} label="More" />
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm">
                                        <ShoppingBag className="w-4 h-4" />
                                    </div>
                                    <div className="text-sm">
                                        <div className="font-bold text-slate-700">Online Purchases</div>
                                        <div className="text-[10px] text-slate-400">Enabled</div>
                                    </div>
                                </div>
                                <div className="w-8 h-5 bg-emerald-500 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm">
                                        <Globe className="w-4 h-4" />
                                    </div>
                                    <div className="text-sm">
                                        <div className="font-bold text-slate-700">International Use</div>
                                        <div className="text-[10px] text-slate-400">Enabled</div>
                                    </div>
                                </div>
                                <div className="w-8 h-5 bg-emerald-500 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        {/* --- COMPARISON / BENEFITS STRIP --- */}
        <div className="mt-24 border-t border-slate-200 pt-16">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">More than just a card.</h2>
                <p className="text-slate-500">Built for foreigners and locals alike. Open an account with your Passport, Asylum Document, or SA ID.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <BenefitCard 
                    title="Banking Partner" 
                    desc="Proudly powered by Access Bank. Your funds are regulated and secure."
                    icon={ShieldCheck}
                />
                <BenefitCard 
                    title="EFT Details" 
                    desc="Receive a unique account number to get paid by your employer directly."
                    icon={Banknote}
                />
                <BenefitCard 
                    title="Zero Fees" 
                    desc="Swipe for free at any retailer. No hidden charges for spending your own money."
                    icon={Zap}
                />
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
  <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-blue-200/20 transition-all border border-transparent hover:border-blue-100">
    <div className="mt-1 h-10 w-10 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
        <Icon className="w-5 h-5" />
    </div>
    <div>
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed mt-1">{desc}</p>
    </div>
  </div>
);

const ControlBtn = ({ icon: Icon, label, active, onClick }) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center gap-2 group ${active ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
    >
        <div className={`
            w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-all
            ${active ? 'bg-blue-600 text-white shadow-blue-500/30' : 'bg-slate-50 text-slate-600 group-hover:bg-white group-hover:shadow-md border border-slate-100'}
        `}>
            <Icon className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold text-slate-500">{label}</span>
    </button>
)

const BenefitCard = ({ title, desc, icon: Icon }) => (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white mb-6">
            <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
)