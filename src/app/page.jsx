"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "../components/Header";
import WelcomeScreen from "../components/WelcomeScreen";
import NoTokensScreen from "../components/NoTokensScreen";
import ChatInterface from "../components/ChatInterface";
import { connectWallet, getGLBBalance } from "../lib/web3";

// App states
const STATE = {
  LANDING: "landing",
  CONNECTING: "connecting",
  CHECKING: "checking",
  NO_TOKENS: "no_tokens",
  CHAT: "chat",
  ERROR: "error",
};

export default function Home() {
  const [appState, setAppState] = useState(STATE.LANDING);
  const [wallet, setWallet] = useState(null);       // address string
  const [provider, setProvider] = useState(null);
  const [balance, setBalance] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Handle MetaMask account changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        // Disconnected
        handleDisconnect();
      } else if (wallet && accounts[0].toLowerCase() !== wallet.toLowerCase()) {
        // Different account selected
        window.location.reload();
      }
    };

    const handleChainChanged = () => window.location.reload();

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [wallet]);

  const handleConnect = useCallback(async () => {
    setAppState(STATE.CONNECTING);
    setErrorMsg("");

    try {
      const { address, provider: prov } = await connectWallet();
      setWallet(address);
      setProvider(prov);

      // Now check token balance
      setAppState(STATE.CHECKING);
      const bal = await getGLBBalance(address, prov);
      setBalance(bal);

      if (bal >= Number(process.env.NEXT_PUBLIC_MIN_TOKEN_BALANCE || 1)) {
        setAppState(STATE.CHAT);
      } else {
        setAppState(STATE.NO_TOKENS);
      }
    } catch (err) {
      console.error("[Connect Error]", err);
      setErrorMsg(err.message || "Failed to connect wallet");
      setAppState(STATE.ERROR);
    }
  }, []);

  const handleDisconnect = useCallback(() => {
    setWallet(null);
    setProvider(null);
    setBalance(null);
    setAppState(STATE.LANDING);
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!wallet || !provider) return;
    try {
      const bal = await getGLBBalance(wallet, provider);
      setBalance(bal);
      if (bal >= Number(process.env.NEXT_PUBLIC_MIN_TOKEN_BALANCE || 1)) {
        setAppState(STATE.CHAT);
      }
    } catch (err) {
      console.error("Balance refresh error:", err);
    }
  }, [wallet, provider]);

  return (
    <div className="bg-grid flex flex-col h-screen overflow-hidden">
      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-glb-600/5 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl" />
      </div>

      <Header
        wallet={wallet}
        balance={balance}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        isConnecting={appState === STATE.CONNECTING || appState === STATE.CHECKING}
      />

      {/* Main content */}
      <main className="flex flex-col flex-1 min-h-0 relative">
        {/* Landing */}
        {appState === STATE.LANDING && (
          <WelcomeScreen onConnect={handleConnect} isConnecting={false} />
        )}

        {/* Connecting / checking */}
        {(appState === STATE.CONNECTING || appState === STATE.CHECKING) && (
          <div className="flex flex-col items-center justify-center flex-1 gap-4">
            <div className="w-12 h-12 border-4 border-glb-800 border-t-glb-400 rounded-full animate-spin" />
            <p className="text-[#8b93c9] text-sm font-mono animate-pulse-slow">
              {appState === STATE.CONNECTING ? "Connecting to MetaMask…" : "Checking GLB token balance…"}
            </p>
          </div>
        )}

        {/* No tokens */}
        {appState === STATE.NO_TOKENS && (
          <div className="flex flex-col items-center flex-1 overflow-y-auto">
            <NoTokensScreen balance={balance} walletAddress={wallet} />
            <button
              onClick={refreshBalance}
              className="mb-8 px-6 py-2.5 rounded-xl border border-glb-700 text-glb-300 text-sm hover:bg-glb-900/30 transition-all"
            >
              🔄 Refresh Balance
            </button>
          </div>
        )}

        {/* Error */}
        {appState === STATE.ERROR && (
          <div className="flex flex-col items-center justify-center flex-1 px-4 text-center gap-4">
            <div className="text-4xl">⚠️</div>
            <h3 className="font-display text-xl text-white">Connection Failed</h3>
            <p className="text-[#8b93c9] text-sm max-w-xs">{errorMsg}</p>
            <button
              onClick={() => setAppState(STATE.LANDING)}
              className="mt-2 px-6 py-2.5 rounded-xl bg-glb-700 hover:bg-glb-600 text-white text-sm transition-all"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Chat */}
        {appState === STATE.CHAT && (
          <ChatInterface wallet={wallet} balance={balance} />
        )}
      </main>
    </div>
  );
}
