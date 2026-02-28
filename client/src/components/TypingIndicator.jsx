import React from 'react'

export default function TypingIndicator() {
  return (
    <div className="message-enter max-w-3xl mx-auto w-full px-5 py-3">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0 w-7 h-7 border border-[#1a2535] flex items-center justify-center mt-0.5">
          <span className="text-[9px] font-mono text-[#0ea5e9] font-semibold">AI</span>
        </div>

        {/* Dots */}
        <div className="bg-[#0b1420] border border-[#1a2535] border-l-[#0ea5e9] border-l-2 px-4 py-3">
          <div className="flex items-center gap-1.5 h-4">
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
          </div>
        </div>
      </div>
    </div>
  )
}
