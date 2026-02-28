import React, { useState, useRef, useEffect } from 'react'

export default function ChatInput({ onSend, isLoading }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [value])

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  function submit() {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setValue('')
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const charCount = value.length
  const isOverLimit = charCount > 4000

  return (
    <div className="flex-shrink-0 border-t border-[#1a2535] px-5 py-4">
      <div className="max-w-3xl mx-auto">
        <div
          className={`flex items-end gap-3 border transition-colors duration-150 ${
            isOverLimit ? 'border-[#ef4444]/50' : 'border-[#1a2535] focus-within:border-[#2d4a63]'
          } bg-[#0b1420] px-4 py-3`}
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Send a message..."
            rows={1}
            disabled={isLoading}
            className="flex-1 bg-transparent text-[13px] text-[#c8d8e8] placeholder-[#2d4050] leading-relaxed disabled:opacity-50 min-h-[22px] max-h-[140px] overflow-y-auto"
          />

          <button
            onClick={submit}
            disabled={!value.trim() || isLoading || isOverLimit}
            className="flex-shrink-0 w-8 h-8 border border-[#1a2535] flex items-center justify-center text-[#3d5a72] hover:text-[#0ea5e9] hover:border-[#0ea5e9]/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
            aria-label="Send message"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 12V2M2 7l5-5 5 5" />
            </svg>
          </button>
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between mt-2 px-1">
          <span className="text-[10px] font-mono text-[#1e2d40]">
            Shift + Enter for new line
          </span>
          {charCount > 0 && (
            <span
              className={`text-[10px] font-mono ${
                isOverLimit ? 'text-[#ef4444]' : 'text-[#1e2d40]'
              }`}
            >
              {charCount} / 4000
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
