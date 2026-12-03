"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useWeb3Modal } from "@web3modal/wagmi/react";
import { Menu, MenuContent, MenuItem, MenuLabel, MenuTrigger } from "@/components/ui/menu";
import { useStellarWallet } from "@/lib/wallets/StellarWalletContext";
import { cn } from "@/lib/utils";

/** Fired by anything that wants the visitor to pick a wallet (the getting-started strip). */
export const OPEN_WALLET_CHOOSER = "piron:open-wallet-chooser";

const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;

/**
 * Connect, for every wallet Piron signs with.
 *
 * The header button opened the EVM modal only, so a Stellar visitor who pressed Connect
 * saw MetaMask and WalletConnect and nothing they could use: a Stellar wallet was offered only
 * inside a Stellar pool's deposit sheet. The button now asks which kind of wallet, and
 * shows every connected wallet, so a Stellar connection is visible from any page.
 */
export function WalletButton() {
  const { address: evm, isConnected: evmConnected } = useAccount();
  const { open } = useWeb3Modal();
  const stellar = useStellarWallet();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setMenuOpen(true);
    window.addEventListener(OPEN_WALLET_CHOOSER, onOpen);
    return () => window.removeEventListener(OPEN_WALLET_CHOOSER, onOpen);
  }, []);

  const anyConnected = Boolean((evmConnected && evm) || stellar.address);

  return (
    <Menu open={menuOpen} onOpenChange={setMenuOpen}>
      <MenuTrigger
        className={cn(
          "focus-ring ml-1 inline-flex h-8 items-center gap-2 rounded px-3 text-[12.5px] font-medium",
          anyConnected
            ? "border border-border text-foreground hover:border-border-strong hover:bg-muted"
            : "bg-foreground text-background hover:bg-foreground/88",
        )}
      >
        {anyConnected ? (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-positive" />
            <span data-numeric className="font-mono text-[12px] tracking-tight">
              {short((stellar.address ?? evm) as string)}
            </span>
            {stellar.address && evmConnected && evm && (
              <span className="text-[11px] text-muted-foreground">+1</span>
            )}
          </>
        ) : (
          "Connect"
        )}
      </MenuTrigger>

      <MenuContent className="w-72" align="end">
        <MenuLabel>Stellar</MenuLabel>
        {stellar.address ? (
          <MenuItem onSelect={() => stellar.disconnect()} className="gap-2.5">
            <Image src="/chains/stellar.svg" alt="" width={18} height={18} className="rounded-full" />
            <span className="flex-1 font-mono text-[12px]">{short(stellar.address)}{stellar.walletName ? <span className="ml-1.5 font-sans text-[11px] text-muted-foreground">{stellar.walletName}</span> : null}</span>
            <span className="text-[11px] text-muted-foreground">Disconnect</span>
          </MenuItem>
        ) : (
          <MenuItem onSelect={() => void stellar.connect()} className="gap-2.5">
            <Image src="/chains/stellar.svg" alt="" width={18} height={18} className="rounded-full" />
            <span className="flex-1">{stellar.connecting ? "Connecting…" : "Connect a Stellar wallet"}</span>
            <span className="text-[11px] text-muted-foreground">Varial, xBull, LOBSTR…</span>
          </MenuItem>
        )}
        {stellar.error && !stellar.address && (
          <p className="px-3 pb-2 text-[11px] leading-relaxed text-negative">{stellar.error}</p>
        )}

        <MenuLabel>EVM</MenuLabel>
        <MenuItem onSelect={() => void open()} className="gap-2.5">
          <span className="inline-block h-[18px] w-[18px] rounded-full bg-muted" />
          <span className="flex-1">
            {evmConnected && evm ? <span className="font-mono text-[12px]">{short(evm)}</span> : "MetaMask, WalletConnect and more"}
          </span>
          {evmConnected && evm && <span className="text-[11px] text-muted-foreground">Manage</span>}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
