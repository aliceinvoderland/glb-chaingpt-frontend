"use client";
import { formatAddress } from "../lib/web3";

export default function Header({ wallet, balance, onConnect, onDisconnect, isConnecting }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1e2348] bg-[#0a0b1a]/90 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-glb-500 to-purple-600 flex items-center justify-center text-lg shadow-lg flex-shrink-0 glow-accent">
            🎓
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-base sm:text-lg text-white leading-none tracking-tight">
              GLB <span className="text-glb-400">ChainGPT</span>
            </h1>
            <p className="text-[10px] text-[#4a5180] font-mono hidden sm:block">GL Bajaj Institute</p>
          </div>
        </div>

        {/* Status badge (desktop) */}
        {wallet && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141630] border border-[#2a2f5a] text-xs">
            <span className="text-[#8b93c9]">GLB Balance:</span>
            <span className={`font-mono font-bold ${balance >= 1 ? "text-glb-400" : "text-red-400"}`}>
              {balance !== null ? `${balance.toFixed(0)} GLB` : "—"}
            </span>
            {balance >= 1 ? (
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            )}
          </div>
        )}

        {/* Wallet button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {!wallet ? (
            <button
              onClick={onConnect}
              disabled={isConnecting}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-glb-600 hover:bg-glb-500 active:scale-95 text-white text-sm font-semibold transition-all duration-150 shadow-lg glow-accent disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isConnecting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Connecting…</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 18v1a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v1h-9a2 2 0 00-2 2v8a2 2 0 002 2h9zm-9-2h10V8H12v8zm4-2.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
                  </svg>
                  <span>Connect Wallet</span>
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#141630] border border-[#2a2f5a] text-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow relative ping-ring" />
                <span className="font-mono text-[#a5bbfd] text-xs">{formatAddress(wallet)}</span>
              </div>
              <button
                onClick={onDisconnect}
                title="Disconnect wallet"
                className="p-2 rounded-xl text-[#4a5180] hover:text-red-400 hover:bg-red-400/10 transition-all duration-150"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
