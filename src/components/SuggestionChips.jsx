"use client";

const SUGGESTIONS = [
  { icon: "💰", text: "What are the B.Tech CSE fees?" },
  { icon: "📚", text: "Show me the CSE syllabus" },
  { icon: "🏫", text: "What facilities does GLB have?" },
  { icon: "💼", text: "Tell me about placements" },
  { icon: "📅", text: "What events happen at GLB?" },
  { icon: "🎓", text: "How to apply for admission?" },
];

export default function SuggestionChips({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {SUGGESTIONS.map((s, i) => (
        <button
          key={i}
          onClick={() => onSelect(s.text)}
          style={{ animationDelay: `${i * 60}ms` }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141630] border border-[#1e2348] hover:border-glb-600 hover:bg-[#181d3a] text-xs text-[#8b93c9] hover:text-glb-300 transition-all duration-200 active:scale-95 message-enter"
        >
          <span>{s.icon}</span>
          <span>{s.text}</span>
        </button>
      ))}
    </div>
  );
}
