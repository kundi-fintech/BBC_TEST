"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

import {
  Mail,
  Lock,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Zap,
  Globe,
  TrendingUp,
  Bitcoin,
  DollarSign,
  Euro,
  Rss,
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError || !data.user) {
        throw signUpError ?? new Error("Unable to complete signup.");
      }

      const { error: insertError } = await supabase.from("app_users").insert({
        user_id: data.user.id,
        email: data.user.email,
      });

      if (insertError) throw insertError;

      router.push("/dashboard");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900 overflow-x-hidden flex flex-col">

      {/* BACKGROUND AMBIENCE (light theme version) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[35%] h-[35%] bg-emerald-300/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[5%] w-[30%] h-[30%] bg-cyan-300/20 rounded-full blur-[120px]" />
      </div>

      {/* TOP SECTION — SIGNUP FORM */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-8">

        {/* Floating Fiat Elements - now light mode */}
        <div className="absolute left-[10%] top-[20%] hidden lg:block animate-spin-slow-reverse duration-[20s]">
          <div className="flex space-x-8 animate-float-spin-1">
            <div className="h-14 w-14 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <span className="font-bold text-2xl text-emerald-600">R</span>
            </div>

            <div className="h-16 w-16 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <DollarSign className="text-blue-600 w-9 h-9" />
            </div>

            <div className="h-12 w-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <Euro className="text-indigo-600 w-7 h-7" />
            </div>
          </div>
        </div>

        {/* Floating Crypto Elements - light theme */}
        <div className="absolute right-[10%] top-[30%] hidden lg:block animate-spin-slow duration-[20s]">
          <div className="flex space-x-8 animate-float-spin-2">
            <div className="h-16 w-16 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <Bitcoin className="text-yellow-500 w-9 h-9" />
            </div>

            <div className="h-12 w-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <span className="font-bold text-lg text-blue-600">ETH</span>
            </div>

            <div className="h-14 w-14 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-200">
              <Rss className="text-purple-600 w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Main Glass Card */}
        <div className="w-full max-w-md relative group">
          {/* Outer Glow */}
          <div className="absolute -inset-0.5 bg-gradient-to-b from-emerald-300/20 to-transparent rounded-3xl blur-xl"></div>

          <div className="relative rounded-3xl bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl p-8">

            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <span className="font-bold text-white text-xl">M</span>
                </div>
              </div>

              <h1 className="text-3xl font-bold mb-1">Create Your Account</h1>
              <p className="text-gray-600 text-sm">
                Start your journey with Africa’s modern money app.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSignup}>
              <div>
                <label className="text-xs font-semibold text-gray-600 ml-1">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@mikasi.money"
                    className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 pl-10 text-gray-900 focus:border-emerald-500 focus:ring-0 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 ml-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 pl-10 text-gray-900 focus:border-emerald-500 focus:ring-0 transition"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-100 border border-red-300 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold py-3 shadow-lg hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all"
              >
                <div className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating Wallet...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </div>
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM INFO SECTION — now clean light mode */}
      <div className="relative z-10 w-full bg-white border-t border-gray-200 py-12">
        <div className="container mx-auto px-6 lg:px-16">
          {/* Marquee */}
          <div className="relative overflow-hidden mb-10 mask-image-gradient">
            <div className="animate-marquee flex gap-8 whitespace-nowrap opacity-50 text-xs font-mono text-gray-500">
              <span className="text-emerald-600">BTC/USD +1.2%</span>
              <span>ETH/USD -0.4%</span>
              <span className="text-emerald-600">SOL/USD +4.1%</span>
              <span>USDC/ZAR 0.0%</span>
              <span className="text-emerald-600">MIKASI/POINTS +12%</span>

              <span className="text-emerald-600">BTC/USD +1.2%</span>
              <span>ETH/USD -0.4%</span>
              <span className="text-emerald-600">SOL/USD +4.1%</span>
              <span>USDC/ZAR 0.0%</span>
              <span className="text-emerald-600">MIKASI/POINTS +12%</span>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InfoCard
              icon={<ShieldCheck className="w-6 h-6 text-emerald-600" />}
              title="Bank-Grade Security"
              desc="Your funds are secured using multi-sig custody and industry-leading encryption."
            />

            <InfoCard
              icon={<Zap className="w-6 h-6 text-yellow-500" />}
              title="Instant Settlement"
              desc="Cross-border transactions settle in seconds using next-gen rails."
            />

            <InfoCard
              icon={<Globe className="w-6 h-6 text-blue-600" />}
              title="Global Access"
              desc="Send, spend and save across multiple countries seamlessly."
            />
          </div>

          <div className="mt-12 text-center text-xs text-gray-500">
            By signing up you agree to our{" "}
            <a href="#" className="underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="underline">
              Financial Risk Policy
            </a>
            .
          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes float-spin-1 {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes float-spin-2 {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(10px) rotate(-5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow-reverse 20s linear infinite; }
        .animate-float-spin-1 { animation: float-spin-1 8s ease-in-out infinite; }
        .animate-float-spin-2 { animation: float-spin-2 8s ease-in-out infinite; }
        .animate-marquee { animation: marquee 30s linear infinite; }
        .mask-image-gradient {
          -webkit-mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
        }
      `}</style>
    </div>
  );
}

/* INFO CARD COMPONENT */
function InfoCard({
  icon,
  title,
  desc,
}: {
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <div className="group p-6 rounded-2xl bg-white border border-gray-200 hover:border-emerald-400/50 shadow-sm hover:shadow-md transition">
      <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gray-100 group-hover:bg-gray-200 transition">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    </div>
  );
}
