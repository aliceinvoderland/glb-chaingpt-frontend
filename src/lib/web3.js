import { ethers } from "ethers";

// Minimal ERC-20 ABI for balance check
const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function name() view returns (string)",
];

const TOKEN_ADDRESS = process.env.NEXT_PUBLIC_GLB_TOKEN_ADDRESS;
const MIN_BALANCE = Number(process.env.NEXT_PUBLIC_MIN_TOKEN_BALANCE || "1");
const REQUIRED_CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID || "11155111");

/**
 * Connect MetaMask and return { address, provider, signer }
 */
export async function connectWallet() {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask not found. Please install MetaMask extension.");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);

  // Request account access
  const accounts = await provider.send("eth_requestAccounts", []);
  if (!accounts || accounts.length === 0) {
    throw new Error("No accounts found. Please unlock MetaMask.");
  }

  // Check network
  const network = await provider.getNetwork();
  const chainId = Number(network.chainId);

  if (chainId !== REQUIRED_CHAIN_ID) {
    // Ask MetaMask to switch to Sepolia
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${REQUIRED_CHAIN_ID.toString(16)}` }],
      });
    } catch (switchError) {
      // If chain not added, add it
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: `0x${REQUIRED_CHAIN_ID.toString(16)}`,
              chainName: process.env.NEXT_PUBLIC_CHAIN_NAME || "Sepolia Testnet",
              rpcUrls: [process.env.NEXT_PUBLIC_RPC_URL || "https://rpc.sepolia.org"],
              nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
              blockExplorerUrls: ["https://sepolia.etherscan.io"],
            },
          ],
        });
      } else {
        throw new Error("Please switch to Sepolia Testnet in MetaMask.");
      }
    }
  }

  const signer = await provider.getSigner();
  const address = await signer.getAddress();

  return { address, provider, signer };
}

/**
 * Get GLB token balance for a wallet address
 * Returns balance as a human-readable number (e.g., 50.0)
 */
export async function getGLBBalance(address, provider) {
  if (!TOKEN_ADDRESS || TOKEN_ADDRESS === "0xYourDeployedContractAddressHere") {
    // Demo mode: return a mock balance of 100 tokens
    console.warn("[Web3] No contract address set — using mock balance of 100 GLB");
    return 100;
  }

  try {
    const contract = new ethers.Contract(TOKEN_ADDRESS, ERC20_ABI, provider);
    const [rawBalance, decimals] = await Promise.all([
      contract.balanceOf(address),
      contract.decimals(),
    ]);

    const balance = Number(ethers.formatUnits(rawBalance, decimals));
    return balance;
  } catch (err) {
    console.error("[Web3] Balance check error:", err);
    throw new Error("Failed to check GLB token balance. Is the contract deployed?");
  }
}

/**
 * Check if wallet has enough GLB tokens to use the AI
 */
export async function hasEnoughTokens(address, provider) {
  const balance = await getGLBBalance(address, provider);
  return { hasEnough: balance >= MIN_BALANCE, balance, minRequired: MIN_BALANCE };
}

/**
 * Format wallet address for display (0x1234...abcd)
 */
export function formatAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
