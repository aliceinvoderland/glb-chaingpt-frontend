"use client";

function UserMessage({ content }) {
  return (
    <div className="flex justify-end message-enter">
      <div className="max-w-[80%] sm:max-w-[70%]">
        <div className="bg-gradient-to-br from-glb-600 to-glb-700 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-lg">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
        </div>
        <p className="text-[10px] text-[#3a4170] mt-1 text-right font-mono">You</p>
      </div>
    </div>
  );
}

function AIMessage({ content, isTyping }) {
  return (
    <div className="flex gap-3 message-enter">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-glb-500 to-purple-600 flex items-center justify-center text-sm flex-shrink-0 mt-0.5 shadow-md glow-accent">
        🎓
      </div>
      <div className="flex-1 max-w-[80%] sm:max-w-[75%]">
        <div className="bg-[#141630] border border-[#1e2348] rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg">
          {isTyping ? (
            <div className="flex items-center gap-1.5 h-5">
              <span className="typing-dot w-2 h-2 rounded-full bg-glb-400 inline-block" />
              <span className="typing-dot w-2 h-2 rounded-full bg-glb-400 inline-block" />
              <span className="typing-dot w-2 h-2 rounded-full bg-glb-400 inline-block" />
            </div>
          ) : (
            <p className="text-sm text-[#c5caeb] leading-relaxed whitespace-pre-wrap">{content}</p>
          )}
        </div>
        <p className="text-[10px] text-[#3a4170] mt-1 font-mono">GLB ChainGPT</p>
      </div>
    </div>
  );
}

function SystemMessage({ content, type = "info" }) {
  const styles = {
    info: "bg-glb-900/40 border-glb-700/50 text-glb-300",
    warning: "bg-amber-900/30 border-amber-700/50 text-amber-300",
    error: "bg-red-900/30 border-red-700/50 text-red-300",
    success: "bg-green-900/30 border-green-700/50 text-green-300",
  };
  const icons = { info: "ℹ️", warning: "⚠️", error: "🚫", success: "✅" };

  return (
    <div className="flex justify-center message-enter">
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium ${styles[type]}`}>
        <span>{icons[type]}</span>
        <span>{content}</span>
      </div>
    </div>
  );
}

export { UserMessage, AIMessage, SystemMessage };
