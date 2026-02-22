"use client";

export default function NoTokensScreen({ balance, walletAddress }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center">
      {/* Warning icon */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-3xl bg-amber-500/10 blur-2xl scale-150" />
        <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-red-500/20 border border-amber-700/40 flex items-center justify-center text-4xl shadow-xl">
          🪙
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-white mb-3">
        You need <span className="text-gold-400">GLB tokens</span> to use AI
      </h2>
      <p className="text-[#8b93c9] text-sm max-w-sm mb-2">
        Your wallet has <span className="text-red-400 font-mono font-bold">{balance?.toFixed(2) ?? "0"} GLB</span> tokens.
        You need at least <span className="text-gold-400 font-mono font-bold">1 GLB</span> to access the AI assistant.
      </p>
      <p className="text-[#4a5180] text-xs max-w-xs mb-8">
        GLB tokens are testnet credits used to gate AI access. No real money required.
      </p>

      {/* How to get tokens */}
      <div className="w-full max-w-sm bg-[#141630] border border-[#1e2348] rounded-2xl p-5 text-left mb-6">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <span>🚀</span> How to get GLB tokens
        </h3>
        <ol className="space-y-2 text-xs text-[#8b93c9]">
          <li className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-glb-800 text-glb-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0">1</span>
            <span>Deploy the <code className="font-mono text-glb-400 bg-glb-900/50 px-1 rounded">GLBToken.sol</code> contract on Sepolia</span>
          </li>
          <li className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-glb-800 text-glb-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0">2</span>
            <span>Call <code className="font-mono text-glb-400 bg-glb-900/50 px-1 rounded">claimFaucet()</code> to receive 50 free GLB tokens</span>
          </li>
          <li className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-glb-800 text-glb-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0">3</span>
            <span>Or ask admin to airdrop tokens to your address</span>
          </li>
          <li className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-glb-800 text-glb-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0">4</span>
            <span>Refresh this page after receiving tokens</span>
          </li>
        </ol>
      </div>

      {/* Links */}
      <div className="flex gap-3">
        <a
          href="https://sepolia.etherscan.io"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-[#141630] border border-[#1e2348] hover:border-glb-600 text-xs text-[#8b93c9] hover:text-white transition-all duration-200"
        >
          Sepolia Etherscan ↗
        </a>
        <a
          href="https://sepoliafaucet.com"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-[#141630] border border-[#1e2348] hover:border-glb-600 text-xs text-[#8b93c9] hover:text-white transition-all duration-200"
        >
          Get Sepolia ETH ↗
        </a>
      </div>

      <p className="mt-6 text-[10px] text-[#3a4170] font-mono">
        Connected: {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
      </p>
    </div>
  );
}
