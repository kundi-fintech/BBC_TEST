import { getSupabaseServer } from '@/lib/supabaseClient';

type Asset = 'ZAR' | 'USDC';

export type UserBalances = {
  ZAR: number;
  USDC: number;
};

interface LedgerEntry {
  asset: string;
  entry_type: string;
  amount: number;
}

/**
 * Determines if an entry type represents a credit (positive) or debit (negative).
 * Common credit types: 'credit', 'deposit', 'income', 'receive', 'refund'
 * Common debit types: 'debit', 'withdrawal', 'expense', 'send', 'payment'
 */
function isCreditEntry(entryType: string): boolean {
  const creditTypes = [
    'credit',
    'deposit',
    'income',
    'receive',
    'refund',
    'transfer_in',
  ];
  const normalizedType = entryType.toLowerCase().trim();
  return creditTypes.includes(normalizedType);
}

/**
 * Fetches and calculates user balances from ledger entries.
 * Sums credits and debits by asset (ZAR and USDC).
 *
 * @param userId - The user ID to fetch balances for
 * @returns A record of balances for each asset, defaulting to 0 if no entries exist
 */
export async function getUserBalances(
  userId: string,
): Promise<UserBalances> {
  const supabase = getSupabaseServer();

  const { data: entries, error } = await supabase
    .from('ledger_entries')
    .select('asset, entry_type, amount')
    .eq('user_id', userId);

  if (error) {
    // If table doesn't exist, return zero balances instead of throwing
    if (
      error.message.includes('Could not find the table') ||
      (error.message.includes('relation') &&
        error.message.includes('does not exist'))
    ) {
      console.warn(
        'Ledger entries table does not exist yet. Returning zero balances.',
      );
      return { ZAR: 0, USDC: 0 };
    }
    throw new Error(`Failed to fetch ledger entries: ${error.message}`);
  }

  // Initialize balances
  const balances: UserBalances = {
    ZAR: 0,
    USDC: 0,
  };

  // If no entries exist, return zero balances
  if (!entries || entries.length === 0) {
    return balances;
  }

  // Sum credits and debits by asset
  for (const entry of entries as LedgerEntry[]) {
    const asset = entry.asset;
    if (asset !== 'ZAR' && asset !== 'USDC') {
      continue; // Skip unknown assets
    }

    const amount = Number(entry.amount) || 0;
    const isCredit = isCreditEntry(entry.entry_type);
    const netAmount = isCredit ? amount : -amount;

    balances[asset as Asset] += netAmount;
  }

  return balances;
}

