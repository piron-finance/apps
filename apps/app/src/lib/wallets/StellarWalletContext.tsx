"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

/**
 * Any Stellar wallet, through Stellar Wallets Kit.
 *
 * This used to speak to Freighter only, through its own API, so an investor using xBull,
 * LOBSTR, Albedo, Hana, Rabet or any other Stellar wallet had no way in. The kit puts
 * one interface in front of all of them and shows its own picker, listing the wallets
 * the visitor has installed and offering to install the rest. Varial (formerly Freighter)
 * is one of them, so nothing that worked before stops working.
 *
 * Stellar signing differs from EVM signing in three ways that shape this file:
 *
 *   - **It signs XDR, not calldata.** The backend returns a base64 transaction envelope
 *     and the network passphrase it was built for; the wallet signs that envelope whole.
 *   - **The passphrase is the network identity.** There is no numeric chain id to switch
 *     to. Signing with the wrong passphrase produces a signature the network rejects, so
 *     the passphrase travels with the transaction.
 *   - **A prepared Soroban envelope expires.** A simulated Soroban transaction carries
 *     time bounds of a few minutes, so the flow is build, sign and submit promptly.
 *
 * The kit is loaded on first use in the browser, never on the server: it touches
 * `window` and `localStorage` as it initialises.
 */

export interface StellarWallet {
  /** G… address of the connected account, or undefined. */
  address?: string;
  /** The network passphrase the wallet reports, when it reports one. */
  networkPassphrase?: string;
  /** The connected wallet's name, for labels ("xBull", "Varial"). */
  walletName?: string;
  /**
   * Whether a Stellar wallet can be offered at all. Always true in a browser: the picker
   * lists installed wallets and offers to install the others, so there is always a next
   * step to show.
   */
  available: boolean;
  connecting: boolean;
  error?: string;
  /** Opens the wallet picker and resolves with the chosen account. */
  connect: () => Promise<string | undefined>;
  disconnect: () => void;
  /**
   * Sign a base64 XDR envelope and return the signed one.
   *
   * Takes the passphrase the envelope was built for rather than reading it from the
   * wallet: a mismatch has to be an error, not something quietly signed for the wrong
   * network.
   */
  signXdr: (xdr: string, networkPassphrase: string) => Promise<string>;
}

const NOT_CONNECTED: StellarWallet = {
  available: false,
  connecting: false,
  connect: async () => undefined,
  disconnect: () => {},
  signXdr: async () => {
    throw new Error("No Stellar wallet connected.");
  },
};

const StellarWalletContext = createContext<StellarWallet>(NOT_CONNECTED);

/** Where the choice to stay connected is remembered, per browser. */
const STORAGE_KEY = "piron_stellar_connected_v1";
const TESTNET_PASSPHRASE = "Test SDF Network ; September 2015";

type Kit = typeof import("@creit.tech/stellar-wallets-kit/sdk").StellarWalletsKit;
let kitPromise: Promise<Kit> | null = null;

/** Load and initialise the kit once per page. */
function loadKit(): Promise<Kit> {
  if (!kitPromise) {
    kitPromise = (async () => {
      const [{ StellarWalletsKit }, { defaultModules }, { Networks }] = await Promise.all([
        import("@creit.tech/stellar-wallets-kit/sdk"),
        import("@creit.tech/stellar-wallets-kit/modules/utils"),
        import("@creit.tech/stellar-wallets-kit/types"),
      ]);
      StellarWalletsKit.init({
        modules: defaultModules(),
        network: Networks.TESTNET,
        authModal: { showInstallLabel: true, hideUnsupportedWallets: false },
      });
      return StellarWalletsKit;
    })().catch((e) => {
      kitPromise = null;
      throw e;
    });
  }
  return kitPromise;
}

/** A network passphrase in words, for messages. */
function networkName(passphrase: string): string {
  if (passphrase === TESTNET_PASSPHRASE) return "Testnet";
  if (passphrase === "Public Global Stellar Network ; September 2015") return "Mainnet";
  if (passphrase === "Test SDF Future Network ; October 2022") return "Futurenet";
  return "another network";
}

function walletNameOf(kit: Kit): string | undefined {
  try {
    return kit.selectedModule?.productName;
  } catch {
    return undefined;
  }
}

export function StellarWalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | undefined>();
  const [networkPassphrase, setNetworkPassphrase] = useState<string | undefined>();
  const [walletName, setWalletName] = useState<string | undefined>();
  const [available, setAvailable] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  // Reconnect silently only if this browser opted in before. Asking for an address on
  // page load would open a wallet prompt nobody asked for, so a wallet that wants to
  // prompt here simply stays disconnected until the visitor presses Connect.
  useEffect(() => {
    setAvailable(typeof window !== "undefined");
    const optedIn = (() => {
      try {
        return localStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    })();
    if (!optedIn) return;
    let cancelled = false;
    (async () => {
      try {
        const kit = await loadKit();
        const { address: addr } = await kit.getAddress();
        if (cancelled || !addr) return;
        setAddress(addr);
        setWalletName(walletNameOf(kit));
        const net = await kit.getNetwork().catch(() => undefined);
        if (!cancelled) setNetworkPassphrase(net?.networkPassphrase ?? TESTNET_PASSPHRASE);
      } catch {
        // Treated as "not connected". Several wallets reject rather than return a flag,
        // and none of them should break the page.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const connect = useCallback(async () => {
    setConnecting(true);
    setError(undefined);
    try {
      const kit = await loadKit();
      const { address: addr } = await kit.authModal();
      if (!addr) throw new Error("The wallet did not return an account.");
      setAddress(addr);
      setWalletName(walletNameOf(kit));
      const net = await kit.getNetwork().catch(() => undefined);
      setNetworkPassphrase(net?.networkPassphrase ?? TESTNET_PASSPHRASE);
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // The connection still holds for this session.
      }
      return addr;
    } catch (e) {
      // Closing the picker is not an error worth showing.
      const message = e instanceof Error ? e.message : String((e as { message?: string })?.message ?? "");
      if (message && !/closed|cancel|reject/i.test(message)) setError(message);
      return undefined;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(undefined);
    setNetworkPassphrase(undefined);
    setWalletName(undefined);
    setError(undefined);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clean up.
    }
    void loadKit()
      .then((kit) => kit.disconnect())
      .catch(() => undefined);
  }, []);

  const signXdr = useCallback(
    async (xdr: string, passphrase: string) => {
      if (!address) throw new Error("Connect a Stellar wallet first.");
      const kit = await loadKit();
      // Varial and most Stellar wallets open on Mainnet. Asked to sign a testnet transaction
      // there, they refuse with an error that does not say why, so check first and say so.
      // A wallet that cannot report its network is left to sign.
      const current = await kit.getNetwork().catch(() => undefined);
      if (current?.networkPassphrase && current.networkPassphrase !== passphrase) {
        throw new Error(
          `Your wallet is on ${networkName(current.networkPassphrase)}. Switch it to ` +
            `${networkName(passphrase)} in the wallet's settings, then try again.`,
        );
      }
      let signed: { signedTxXdr?: string } | undefined;
      try {
        signed = await kit.signTransaction(xdr, { networkPassphrase: passphrase, address });
      } catch (e) {
        const message = e instanceof Error ? e.message : String((e as { message?: string })?.message ?? e);
        if (/declin|reject|denied|cancel|closed/i.test(message)) {
          throw new Error("The request was declined in your wallet. Nothing was sent.");
        }
        throw new Error(message || "The wallet could not sign this transaction.");
      }
      const envelope = signed?.signedTxXdr;
      if (!envelope) throw new Error("The wallet returned no signed transaction.");
      return envelope;
    },
    [address]
  );

  return (
    <StellarWalletContext.Provider
      value={{ address, networkPassphrase, walletName, available, connecting, error, connect, disconnect, signXdr }}
    >
      {children}
    </StellarWalletContext.Provider>
  );
}

export function useStellarWallet() {
  return useContext(StellarWalletContext);
}
