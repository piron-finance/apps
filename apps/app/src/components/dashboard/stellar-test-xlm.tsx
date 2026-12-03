"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { rpc as stellarRpc } from "@stellar/stellar-sdk";

/**
 * Test XLM for a brand-new Stellar wallet.
 *
 * A wallet such as Varial or xBull creates a key, not an account: the account exists on the
 * ledger only once someone sends it XLM. Until then it can sign nothing, every deposit fails,
 * and the EVM test-token banner offers nothing for Stellar. On testnet, friendbot creates and
 * funds the account in one request, so a first-time visitor can deposit within a minute.
 *
 * Testnet only, and shown only while the account does not exist yet.
 */
const FRIENDBOT = "https://friendbot.stellar.org";
const TESTNET_RPC = "https://soroban-testnet.stellar.org";

export function StellarTestXlm({
  pool,
  account,
  onFunded,
}: {
  pool: { networkId?: string | null };
  account: string;
  onFunded: () => void;
}) {
  const testnet = pool.networkId === "stellar:testnet";
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const { data: exists, refetch } = useQuery({
    queryKey: ["stellar-account-exists", account],
    enabled: testnet && Boolean(account),
    staleTime: 30_000,
    queryFn: async () => {
      try {
        await new stellarRpc.Server(TESTNET_RPC).getAccount(account);
        return true;
      } catch (e) {
        // Anything other than "not found" is a read failure, not proof the account is new.
        if (/not found/i.test(e instanceof Error ? e.message : String(e))) return false;
        throw e;
      }
    },
  });

  if (!testnet || exists !== false) {
    return message?.ok ? <p className="mt-3 text-[11px] text-brand-ink">{message.text}</p> : null;
  }

  const fund = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`${FRIENDBOT}/?addr=${encodeURIComponent(account)}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.detail || `Friendbot answered ${res.status}.`);
      }
      setMessage({ ok: true, text: "Your testnet account is funded with 10,000 test XLM." });
      await refetch();
      onFunded();
    } catch (e) {
      setMessage({ ok: false, text: e instanceof Error ? e.message : "Funding did not go through. Try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-3 rounded-lg border border-border-subtle bg-surface-sunken px-3 py-2.5">
      <p className="text-[11.5px] leading-relaxed text-foreground">
        This wallet has no testnet account yet, so it cannot deposit. Get free test XLM to open one. It has no
        real value.
      </p>
      <button
        onClick={fund}
        disabled={busy}
        className="mt-2 rounded-full border border-brand-line px-3 py-1 text-[11px] text-brand-ink hover:bg-brand-soft disabled:opacity-50"
      >
        {busy ? "Funding…" : "Get 10,000 test XLM"}
      </button>
      {message && !message.ok && <p className="mt-2 text-[11px] text-negative">{message.text}</p>}
    </div>
  );
}
