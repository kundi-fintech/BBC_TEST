"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

export default function RateCalculator() {
  const [from, setFrom] = useState("ZAR");
  const [to, setTo] = useState("USDC");
  const [amount, setAmount] = useState<number | "">("");
  const [accepted, setAccepted] = useState(false);

  // dummy rate: 1 ZAR = 0.054 USD -> 1 USDC = 1 USD => so USDC per ZAR = 0.054
  const dummyRate = useMemo(() => {
    if (from === "ZAR" && to === "USDC") return 0.054;
    if (from === "ZAR" && to === "USD") return 0.054;
    if (from === "USD" && to === "USDC") return 1;
    return 0.054;
  }, [from, to]);

  const feePercent = 0.1; // 1% fee for demo
  const fee = typeof amount === "number" ? amount * feePercent : 0;
  const amountAfterFee = typeof amount === "number" ? Math.max(amount - fee, 0) : 0;
  const usdc = amountAfterFee * dummyRate;

  function onAccept() {
    setAccepted(true);
    // In production: lock rate, create pending transfer, require payment
  }

  return (
    <div className="w-full text-left">
      <label className="text-xs text-[#9ed8ff]">Route</label>
      <div className="mt-2 flex gap-2">
        <select value={from} onChange={(e) => setFrom(e.target.value)} className="flex-1 bg-[#0f1419] border border-white/6 rounded px-3 py-2 text-sm">
          <option>ZAR</option>
          <option>USD</option>
        </select>
        <div className="px-2 flex items-center text-sm text-[#9ed8ff]">→</div>
        <select value={to} onChange={(e) => setTo(e.target.value)} className="flex-1 bg-[#0f1419] border border-white/6 rounded px-3 py-2 text-sm">
          <option>USDC</option>
          <option>USD</option>
        </select>
      </div>

      <label className="text-xs text-[#9ed8ff] mt-3 block">Amount ({from})</label>
      <input
        inputMode="numeric"
        value={amount === "" ? "" : String(amount)}
        onChange={(e) => {
          const v = e.target.value.replace(/[^\d.]/g, "");
          setAmount(v === "" ? "" : Number(v));
          setAccepted(false);
        }}
        placeholder="0.00"
        className="mt-2 w-full bg-[#0b1014] border border-white/6 rounded px-3 py-2 text-lg font-semibold"
      />

      <div className="mt-3 text-sm grid grid-cols-2 gap-2">
        <div className="text-[#9ed8ff]">Rate</div>
        <div className="text-right text-white font-semibold">{dummyRate.toFixed(6)}</div>

        <div className="text-[#9ed8ff]">Fee ({(feePercent * 100).toFixed(2)}%)</div>
        <div className="text-right text-white">ZAR {fee.toFixed(2)}</div>

        <div className="text-[#9ed8ff]">Amount after fee</div>
        <div className="text-right text-white">ZAR {amountAfterFee.toFixed(2)}</div>

        <div className="text-[#9ed8ff]">You receive</div>
        <div className="text-right text-white font-semibold">{usdc.toFixed(6)} USDC</div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {!accepted ? (
          <>
            <button className="col-span-1 px-3 py-2 rounded bg-[#1b2430] border border-white/6 text-sm" onClick={() => setAmount("")}>
              Reset
            </button>
            <button
              className="col-span-1 px-3 py-2 rounded bg-[#3b82f6] text-black font-semibold"
              onClick={onAccept}
              disabled={amount === "" || (typeof amount === "number" && amount <= 0)}
            >
              Accept rate
            </button>
          </>
        ) : (
          <div className="col-span-2 flex flex-col gap-3">
            <div className="p-3 rounded bg-[#0f1419] border border-white/6 text-sm">
              Rate locked for 10 minutes. Proceed to payment to complete the transfer.
            </div>
            <div className="flex gap-2">
              <Link href="/auth/login" className="flex-1 text-center px-3 py-2 rounded bg-[#3b82f6] text-black font-semibold">Login to pay</Link>
              <Link href="/auth/signup" className="flex-1 text-center px-3 py-2 rounded border border-white/6">Create account</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
