import React, { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

const SUGGESTED_PROMPTS = [
  'Explain how REST APIs work',
  'Write a Python function to sort a list of dictionaries',
  'What are the key differences between SQL and NoSQL databases?',
  'How does async/await work in JavaScript?',
]

function EmptyState({ onSuggestedPrompt }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-5 text-center">
      <div className="mb-8">
        <div className="w-12 h-12 border border-[#1a2535] flex items-center justify-center mx-auto mb-5">
          <span className="text-[16px] font-mono font-semibold text-[#0ea5e9]">AI</span>
        </div>
        <h2 className="text-[16px] font-semibold text-[#c8d8e8] mb-2 tracking-tight">
          AI Assistant
        </h2>
        <p className="text-[12px] font-mono text-[#3d5a72] max-w-xs leading-relaxed">
          Ask anything. Powered by Llama 3.1 via OpenRouter.
        </p>
      </div>

      {/* Suggested prompts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-xl">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => onSuggestedPrompt(prompt)}
            className="text-left text-[12px] font-mono text-[#5a7a96] border border-[#1a2535] px-4 py-3 hover:border-[#0ea5e9]/40 hover:text-[#8aafc8] hover:bg-[#0b1420] transition-all duration-150"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function MessageList({ messages, isLoading, error, onSuggestedPrompt }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 overflow-y-auto">
        <EmptyState onSuggestedPrompt={onSuggestedPrompt} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto py-4">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {isLoading && <TypingIndicator />}

      {error && (
        <div className="max-w-3xl mx-auto px-5 py-2">
          <div className="bg-[#1a0a0a] border border-[#ef4444]/30 px-4 py-3">
            <p className="text-[12px] font-mono text-[#ef4444]">{error}</p>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
