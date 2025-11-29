"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

import {
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Bitcoin,
  DollarSign,
  Euro,
  Rss,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError || !data.user) throw loginError ?? new Error("Unable to log in.");

      router.refresh();
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col overflow-x-hidden">

      {/* Light Theme Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[35%] h-[35%] bg-emerald-300/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[5%] w-[30%] h-[30%] bg-cyan-300/20 rounded-full blur-[120px]" />
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20">

        {/* Floating Fiat Icons */}
        <div className="absolute left-[10%] top-[22%] hidden lg:block animate-spin-slow-reverse">
          <div className="flex space-x-8 animate-float-spin-1">
            <div className="h-14 w-14 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <span className="text-emerald-600 text-2xl font-bold">R</span>
            </div>
            <div className="h-16 w-16 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
            <div className="h-12 w-12 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <Euro className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Floating Crypto Icons */}
        <div className="absolute right-[10%] top-[30%] hidden lg:block animate-spin-slow">
          <div className="flex space-x-8 animate-float-spin-2">
            <div className="h-16 w-16 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <Bitcoin className="w-9 h-9 text-yellow-500" />
            </div>
            <div className="h-12 w-12 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <span className="text-lg text-blue-600 font-bold">ETH</span>
            </div>
            <div className="h-14 w-14 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center">
              <Rss className="w-7 h-7 text-purple-600" />
            </div>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="w-full max-w-md relative">

          {/* Glow */}
          <div className="absolute -inset-0.5 bg-gradient-to-b from-emerald-300/20 to-transparent rounded-3xl blur-xl" />

          <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-3xl p-8">

            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <span className="font-bold text-white text-xl">M</span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold">Welcome Back</h1>
              <p className="text-gray-600 text-sm mt-1">
                Log in to access your Mikasi Wallet.
              </p>
            </div>

            {/* FORM */}
            <form className="space-y-6" onSubmit={handleLogin}>

              {/* EMAIL */}
              <div>
                <label className="text-xs font-semibold text-gray-600 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@mikasi.money"
                    className="w-full pl-10 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:border-emerald-500 focus:ring-0"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-600 ml-1">
                    Password
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-emerald-600 hover:text-emerald-700"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:border-emerald-500 focus:ring-0"
                  />
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-lg bg-red-100 border border-red-300 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold shadow-lg hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all"
              >
                <div className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Switch to Signup */}
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                New to Mikasi?{" "}
                <Link
                  href="/auth/signup"
                  className="text-emerald-600 font-semibold hover:text-emerald-700"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER INFO CARDS (Matches Signup Page) */}
      <div className="w-full bg-white border-t border-gray-200 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">

          <InfoCard
            icon={<ShieldCheck className="w-6 h-6 text-emerald-600" />}
            title="Bank-Grade Security"
            desc="Multi-sig custody, encrypted sessions, and fraud monitoring."
          />

          <InfoCard
            icon={<Zap className="w-6 h-6 text-yellow-500" />}
            title="Lightning Fast"
            desc="Instant balances, instant payments — built for modern Africa."
          />

          <InfoCard
            icon={<Globe className="w-6 h-6 text-blue-600" />}
            title="Global Access"
            desc="Log in from anywhere, send money to over 40 supported corridors."
          />
        </div>
      </div>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes spin-slow { from {transform: rotate(0deg);} to {transform: rotate(360deg);} }
        @keyframes spin-slow-reverse { from {transform: rotate(360deg);} to {transform: rotate(0deg);} }
        @keyframes float-spin-1 {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(6deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes float-spin-2 {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(10px) rotate(-6deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow-reverse 20s linear infinite; }
        .animate-float-spin-1 { animation: float-spin-1 8s ease-in-out infinite; }
        .animate-float-spin-2 { animation: float-spin-2 8s ease-in-out infinite; }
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
    <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
      <div className="h-12 w-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{desc}</p>
    </div>
  );
}
