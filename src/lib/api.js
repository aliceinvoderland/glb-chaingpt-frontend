const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Send a message to the GLB ChainGPT backend
 * @param {Array} messages - Array of {role, content} objects
 * @param {string} walletAddress - Connected wallet address
 */
export async function sendMessage(messages, walletAddress) {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, walletAddress }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to get AI response");
  }

  return data.reply;
}
