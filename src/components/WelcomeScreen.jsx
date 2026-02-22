"use client";

export default function WelcomeScreen({ onConnect, isConnecting }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center">
      {/* Hero badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-glb-900/50 border border-glb-700/50 text-glb-300 text-xs font-mono mb-6 animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-glb-400 animate-pulse-slow" />
        Web3 × AI College Assistant
      </div>

      {/* Logo glow */}
      <div className="relative mb-6 animate-float">
        <div className="absolute inset-0 rounded-3xl bg-glb-500/20 blur-2xl scale-150" />
        <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-glb-500 to-purple-700 flex items-center justify-center text-5xl shadow-2xl glow-accent">
          🎓
        </div>
      </div>

      <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3 glow-text">
        GLB <span className="text-glb-400">ChainGPT</span>
      </h2>
      <p className="text-[#8b93c9] text-base max-w-md mb-2">
        Your AI-powered guide for <span className="text-white font-medium">GL Bajaj Institute of Technology & Management</span>
      </p>
      <p className="text-[#4a5180] text-sm max-w-sm mb-10">
        Ask about fees, syllabus, admissions, faculty, placements, events, and more.
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {["🔗 Web3 Login", "🤖 AI Powered", "📚 College Info", "🔒 Token Gated"].map((f) => (
          <span key={f} className="px-3 py-1.5 rounded-full bg-[#141630] border border-[#1e2348] text-xs text-[#6b7280]">
            {f}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onConnect}
        disabled={isConnecting}
        className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-glb-600 to-glb-500 hover:from-glb-500 hover:to-purple-600 text-white font-bold text-base shadow-2xl glow-accent transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isConnecting ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Connecting to MetaMask…
          </>
        ) : (
          <>
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 18v1a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v1h-9a2 2 0 00-2 2v8a2 2 0 002 2h9zm-9-2h10V8H12v8zm4-2.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
            </svg>
            Connect MetaMask to Start
          </>
        )}
      </button>

      <p className="mt-4 text-[10px] text-[#3a4170] font-mono">
        Requires GLB tokens on Sepolia Testnet • No real ETH needed
      </p>
    </div>
  );
}
