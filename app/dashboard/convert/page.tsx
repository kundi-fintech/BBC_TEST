"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const CONVERSION_RATE = 0.05; // 1 ZAR = 0.05 USDC

export default function ConvertPage() {
  const router = useRouter();
  const [zarAmount, setZarAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usdcAmount = zarAmount
    ? (parseFloat(zarAmount) * CONVERSION_RATE).toFixed(2)
    : "0.00";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const amountNum = parseFloat(zarAmount);
      if (isNaN(amountNum) || amountNum <= 0) {
        throw new Error("Please enter a valid ZAR amount greater than 0");
      }

      const response = await fetch("/api/simulate/convert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: amountNum }),
      });

      let data;
      try {
        const text = await response.text();
        data = text ? JSON.parse(text) : {};
      } catch (parseError) {
        console.error("Failed to parse response:", parseError);
        throw new Error("Invalid response from server");
      }

      if (!response.ok) {
        throw new Error(data.error || data.message || "Conversion failed");
      }

      // Redirect to dashboard on success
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
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-semibold text-gray-900">
          Convert currency
        </h1>
        <p className="mb-6 text-sm text-gray-600">
          Convert ZAR to USDC at a rate of 1 ZAR = {CONVERSION_RATE} USDC
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="zarAmount"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              ZAR Amount
            </label>
            <input
              id="zarAmount"
              type="number"
              step="0.01"
              min="0.01"
              value={zarAmount}
              onChange={(event) => setZarAmount(event.target.value)}
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="0.00"
            />
          </div>

          <div className="rounded-md bg-gray-50 px-3 py-2">
            <p className="text-xs text-gray-500">You will receive</p>
            <p className="text-lg font-semibold text-gray-900">
              {usdcAmount} USDC
            </p>
          </div>

          {error && (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isSubmitting ? "Converting..." : "Convert"}
          </button>
        </form>
      </div>
    </div>
  );
}
