import React from 'react'

export default function ChatHeader({ onClear, hasMessages }) {
  return (
    <header className="flex-shrink-0 border-b border-[#1a2535] px-5 py-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-4">
          <div className="w-[3px] h-7 bg-[#0ea5e9]" />
          <div>
            <h1 className="text-[14px] font-semibold text-[#c8d8e8] tracking-tight leading-none mb-1">
              AI Assistant
            </h1>
            <p className="text-[10px] font-mono text-[#3d5a72] tracking-[0.15em] uppercase">
              Llama 3.1 — OpenRouter
            </p>
          </div>
        </div>

        {/* Right: Status + Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-50" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
            </span>
            <span className="text-[10px] font-mono text-[#3d5a72] tracking-widest">CONNECTED</span>
          </div>

          {hasMessages && (
            <button
              onClick={onClear}
              className="text-[10px] font-mono text-[#3d5a72] border border-[#1a2535] px-3 py-1.5 hover:text-[#ef4444] hover:border-[#ef4444]/30 transition-all duration-150 tracking-wider uppercase"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
