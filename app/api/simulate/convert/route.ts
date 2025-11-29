import { NextResponse } from "next/server";

import { createServerClient } from "@/lib/supabaseClient";
import { getSupabaseServer } from "@/lib/supabaseClient";

const JSON_HEADERS = { "Content-Type": "application/json" };
const CONVERSION_RATE = 0.05; // 1 ZAR = 0.05 USDC

function jsonResponse(
  body: Record<string, unknown>,
  init?: ResponseInit,
): NextResponse {
  return new NextResponse(JSON.stringify(body), {
    headers: JSON_HEADERS,
    ...init,
  });
}

/**
 * Calculate user's ZAR balance from ledger entries
 */
async function getZarBalance(
  supabase: ReturnType<typeof getSupabaseServer>,
  userId: string,
): Promise<number> {
  const { data: entries, error } = await supabase
    .from("ledger_entries")
    .select("asset, entry_type, amount")
    .eq("user_id", userId)
    .eq("asset", "ZAR");

  if (error) {
    console.error("Error fetching ledger entries:", error);
    return 0;
  }

  if (!entries || entries.length === 0) {
    return 0;
  }

  let balance = 0;
  for (const entry of entries) {
    const amount = Number(entry.amount) || 0;
    const isCredit =
      entry.entry_type?.toLowerCase() === "credit" ||
      entry.entry_type?.toLowerCase() === "deposit" ||
      entry.entry_type?.toLowerCase() === "income" ||
      entry.entry_type?.toLowerCase() === "receive" ||
      entry.entry_type?.toLowerCase() === "refund" ||
      entry.entry_type?.toLowerCase() === "transfer_in";

    balance += isCredit ? amount : -amount;
  }

  return balance;
}

/**
 * Get or create a wallet for a user and asset
 */
async function getOrCreateWallet(
  supabase: ReturnType<typeof getSupabaseServer>,
  userId: string,
  asset: "ZAR" | "USDC",
): Promise<{ id: string }> {
  // Check if wallet exists
  const { data: existingWallet, error: walletQueryError } = await supabase
    .from("wallets")
    .select("id")
    .eq("user_id", userId)
    .eq("asset", asset)
    .maybeSingle();

  if (walletQueryError && walletQueryError.code !== "PGRST116") {
    throw new Error(`Unable to check for ${asset} wallet: ${walletQueryError.message}`);
  }

  if (existingWallet) {
    return existingWallet;
  }

  // Create wallet if it doesn't exist
  const { data: newWallet, error: createWalletError } = await supabase
    .from("wallets")
    .insert({
      user_id: userId,
      asset,
    })
    .select("id")
    .single();

  if (createWalletError || !newWallet) {
    throw new Error(
      `Unable to create ${asset} wallet: ${createWalletError?.message || "Unknown error"}`,
    );
  }

  return newWallet;
}

export async function POST(request: Request) {
  try {
    // Get authenticated user using server client that reads cookies
    const supabaseAuth = await createServerClient();
    const {
      data: { user },
      error: userError,
    } = await supabaseAuth.auth.getUser();

    if (userError || !user) {
      return jsonResponse({ error: "Unauthorized" }, { status: 401 });
    }

    // Use service role client for database operations
    const supabase = getSupabaseServer();

    // Parse and validate amount
    let amount: number;
    try {
      const body = await request.json();
      amount = Number(body?.amount);
    } catch (error) {
      console.error("Failed to parse request body:", error);
      return jsonResponse({ error: "Invalid JSON body" }, { status: 400 });
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return jsonResponse(
        { error: "Amount must be a positive number" },
        { status: 400 },
      );
    }

    // Ensure user exists in app_users
    const { data: appUser, error: appUserError } = await supabase
      .from("app_users")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (appUserError && appUserError.code !== "PGRST116") {
      console.error("Error checking app_users:", appUserError);
      return jsonResponse(
        { error: "Unable to verify user account" },
        { status: 500 },
      );
    }

    if (!appUser) {
      const { error: createAppUserError } = await supabase
        .from("app_users")
        .insert({
          id: user.id,
        });

      if (createAppUserError) {
        console.error("Failed to create app_users entry:", createAppUserError);
        return jsonResponse(
          { error: "Unable to create user account" },
          { status: 500 },
        );
      }
    }

    // Calculate conversion
    const usdcAmount = amount * CONVERSION_RATE;

    // Check ZAR balance
    const zarBalance = await getZarBalance(supabase, user.id);
    if (zarBalance < amount) {
      return jsonResponse(
        {
          error: "Insufficient ZAR balance",
          balance: zarBalance,
          required: amount,
        },
        { status: 400 },
      );
    }

    // Get or create both wallets
    const zarWallet = await getOrCreateWallet(supabase, user.id, "ZAR");
    const usdcWallet = await getOrCreateWallet(supabase, user.id, "USDC");

    // Create transaction
    const {
      data: transaction,
      error: transactionError,
    } = await supabase
      .from("transactions")
      .insert({
        user_id: user.id,
        type: "convert_flow",
        status: "completed",
        amount: usdcAmount,
        asset: "USDC",
      })
      .select("id")
      .single();

    if (transactionError || !transaction) {
      console.error("Failed to create transaction", transactionError);
      return jsonResponse(
        { error: "Unable to create transaction" },
        { status: 500 },
      );
    }

    // Insert ledger entries: debit ZAR, credit USDC
    const { error: ledgerError } = await supabase
      .from("ledger_entries")
      .insert([
        {
          user_id: user.id,
          wallet_id: zarWallet.id,
          entry_type: "debit",
          amount,
          asset: "ZAR",
        },
        {
          user_id: user.id,
          wallet_id: usdcWallet.id,
          entry_type: "credit",
          amount: usdcAmount,
          asset: "USDC",
        },
      ]);

    if (ledgerError) {
      console.error("Failed to insert ledger entries", ledgerError);
      return jsonResponse(
        { error: "Unable to record conversion in ledger" },
        { status: 500 },
      );
    }

    // Insert transaction event
    const { error: eventError } = await supabase
      .from("transaction_events")
      .insert({
        transaction_id: transaction.id,
        event_type: "conversion_completed",
      });

    if (eventError) {
      console.error("Failed to create transaction event", eventError);
      return jsonResponse(
        { error: "Unable to record transaction event" },
        { status: 500 },
      );
    }

    return jsonResponse({ success: true });
  } catch (error) {
    console.error("Unexpected error in convert route:", error);
    return jsonResponse(
      {
        error:
          error instanceof Error ? error.message : "An unexpected error occurred",
      },
      { status: 500 },
    );
  }
}
