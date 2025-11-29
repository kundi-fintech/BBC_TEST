#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';
import { createClient } from '@supabase/supabase-js';

const ENV_FILES = ['.env.local', '.env'];

for (const file of ENV_FILES) {
  const filePath = resolve(process.cwd(), file);
  if (!existsSync(filePath)) continue;

  const contents = readFileSync(filePath, 'utf8');
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    const rawValue = trimmed.slice(eqIndex + 1).trim();
    const unquoted = rawValue.replace(/^['"]|['"]$/g, '');

    if (!process.env[key]) {
      process.env[key] = unquoted;
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

function assertEnv(value, name) {
  if (!value) {
    throw new Error(
      `Missing ${name}. Add it to your environment or .env.local before running this script.`,
    );
  }
}

async function testAnonKey() {
  const response = await fetch(`${supabaseUrl}/auth/v1/settings`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Anon key test failed with status ${response.status}: ${await response.text()}`,
    );
  }

  const data = await response.json();
  return {
    status: response.status,
    emailConfirmationsEnabled: Boolean(data?.email?.enable_confirmations),
  };
}

async function testServiceKey(serverClient) {
  const { data, error } = await serverClient.auth.admin.listUsers({
    page: 1,
    perPage: 1,
  });

  if (error) {
    throw error;
  }

  return {
    status: 'ok',
    sampleUserCount: data?.users?.length ?? 0,
  };
}

async function main() {
  try {
    assertEnv(supabaseUrl, 'NEXT_PUBLIC_SUPABASE_URL');
    assertEnv(supabaseAnonKey, 'NEXT_PUBLIC_SUPABASE_ANON_KEY');
    assertEnv(supabaseServiceKey, 'SUPABASE_SERVICE_KEY');

    const serverClient = createClient(supabaseUrl, supabaseServiceKey);

    console.log('Testing Supabase credentials...\n');
    console.log('Supabase URL:', supabaseUrl);

    const anonResult = await testAnonKey();
    console.log('✅ Public anon key looks good:', anonResult);

    const serviceResult = await testServiceKey(serverClient);
    console.log('✅ Service role key looks good:', serviceResult);

    console.log('\nAll Supabase credentials appear to be valid.');
  } catch (error) {
    console.error('❌ Supabase credential test failed.');
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

main();

