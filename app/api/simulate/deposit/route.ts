import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { createServerClient } from "@/lib/supabaseClient";
import { getSupabaseServer } from "@/lib/supabaseClient";

const JSON_HEADERS = { "Content-Type": "application/json" };

function jsonResponse(
  body: Record<string, unknown>,
  init?: ResponseInit,
): NextResponse {
  return new NextResponse(JSON.stringify(body), {
    headers: JSON_HEADERS,
    ...init,
  });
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

    // Ensure user exists in app_users table (required for foreign key in wallets)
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
      // Create app_users entry if it doesn't exist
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

    // Check if ZAR wallet exists, create if it doesn't
    let wallet;
    const { data: existingWallet, error: walletQueryError } = await supabase
      .from("wallets")
      .select("id")
      .eq("user_id", user.id)
      .eq("asset", "ZAR")
      .maybeSingle();

    if (walletQueryError && walletQueryError.code !== "PGRST116") {
      // PGRST116 is "not found" which is fine, we'll create it
      console.error("Error querying wallet:", walletQueryError);
      return jsonResponse(
        { error: "Unable to check for wallet" },
        { status: 500 },
      );
    }

    if (existingWallet) {
      wallet = existingWallet;
    } else {
      // Create ZAR wallet if it doesn't exist
      const { data: newWallet, error: createWalletError } = await supabase
        .from("wallets")
        .insert({
          user_id: user.id,
          asset: "ZAR",
        })
        .select("id")
        .single();

      if (createWalletError || !newWallet) {
        console.error("Failed to create ZAR wallet:", createWalletError);
        // Include the actual error message for debugging
        return jsonResponse(
          {
            error: "Unable to create ZAR wallet",
            details: createWalletError?.message,
          },
          { status: 500 },
        );
      }

      wallet = newWallet;
    }

    const {
      data: transaction,
      error: transactionError,
    } = await supabase
      .from("transactions")
      .insert({
        user_id: user.id,
        type: "deposit_flow",
        status: "completed",
        amount,
        asset: "ZAR",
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

    const { error: ledgerError } = await supabase
      .from("ledger_entries")
      .insert({
        user_id: user.id,
        wallet_id: wallet.id,
        entry_type: "credit",
        amount,
        asset: "ZAR",
      });

    if (ledgerError) {
      console.error("Failed to insert ledger entry", ledgerError);
      return jsonResponse(
        { error: "Unable to record deposit in ledger" },
        { status: 500 },
      );
    }

    const { error: eventError } = await supabase
      .from("transaction_events")
      .insert({
        transaction_id: transaction.id,
        event_type: "deposit_completed",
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
    console.error("Unexpected error in deposit route:", error);
    return jsonResponse(
      {
        error:
          error instanceof Error ? error.message : "An unexpected error occurred",
      },
      { status: 500 },
    );
  }
}
