"use client";

import { useCallback } from "react";
import { useAccount } from "wagmi";
import { useWeb3Modal } from "@web3modal/wagmi/react";
import { useStellarWallet } from "@/lib/wallets/StellarWalletContext";
import { useSolanaWallet } from "@/lib/wallets/SolanaWalletContext";
import { runtimeOf, type ChainRuntime } from "@/lib/constants/networks";

/**
 * The wallet that can hold a position in this pool, and how to connect it.
 *
 * The pool page read `useAccount()` from wagmi for every pool, so an investor with a
 * Stellar position connected through Freighter saw "Connect a wallet" under Your positions
 * and could not withdraw from the pool page, while the same position showed in Portfolio.
 * A position is keyed on the address that holds it, and that address comes from the
 * wallet of the pool's own runtime.
 */
export function usePoolWallet(pool?: { networkId?: string | null }): {
  runtime: ChainRuntime;
  address?: string;
  isConnected: boolean;
  connect: () => void;
} {
  const runtime: ChainRuntime = runtimeOf(pool?.networkId ?? undefined) ?? "evm";
  const evm = useAccount();
  const { open } = useWeb3Modal();
  const stellar = useStellarWallet();
  const solana = useSolanaWallet();

  const connect = useCallback(() => {
    if (runtime === "stellar") {
      // The kit's picker lists every Stellar wallet, installed or not.
      void stellar.connect();
      return;
    }
    if (runtime === "solana") {
      if (!solana.available) window.open("https://phantom.app/download", "_blank", "noopener");
      else void solana.connect();
      return;
    }
    void open();
  }, [runtime, stellar, solana, open]);

  if (runtime === "stellar") {
    return { runtime, address: stellar.address, isConnected: Boolean(stellar.address), connect };
  }
  if (runtime === "solana") {
    return { runtime, address: solana.address, isConnected: Boolean(solana.address), connect };
  }
  return { runtime, address: evm.address, isConnected: evm.isConnected, connect };
}
