import React, { useState } from 'react'

// ─── Inline markdown renderer ────────────────────────────────────────────────

function parseInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#dde8f0]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[#0ea5e9] bg-[#0d1826] px-1.5 py-0.5 text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function parseMarkdown(text) {
  const lines = text.split('\n')
  const elements = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    // Fenced code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={key++} className="my-3 border border-[#1a2d42] overflow-hidden">
          {lang && (
            <div className="flex items-center justify-between bg-[#0d1826] px-4 py-2 border-b border-[#1a2d42]">
              <span className="text-[10px] font-mono text-[#3d5a72] tracking-widest uppercase">
                {lang}
              </span>
            </div>
          )}
          <pre className="overflow-x-auto p-4 bg-[#080e16]">
            <code className="text-[12px] font-mono text-[#a8c4d8] leading-relaxed">
              {codeLines.join('\n')}
            </code>
          </pre>
        </div>
      )
      i++ // skip closing ```
      continue
    }

    // Blank line → spacer
    if (line.trim() === '') {
      elements.push(<div key={key++} className="h-2" />)
      i++
      continue
    }

    // Unordered list item
    if (line.match(/^[-*]\s/)) {
      elements.push(
        <div key={key++} className="flex gap-2 mb-1">
          <span className="text-[#0ea5e9] mt-[3px] flex-shrink-0">—</span>
          <span className="text-[13px] text-[#a8c4d8] leading-relaxed">
            {parseInline(line.slice(2))}
          </span>
        </div>
      )
      i++
      continue
    }

    // Regular paragraph
    elements.push(
      <p key={key++} className="text-[13px] text-[#a8c4d8] leading-relaxed mb-1">
        {parseInline(line)}
      </p>
    )
    i++
  }

  return elements
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  function handleCopy() {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const time = new Date(message.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  if (isUser) {
    return (
      <div className="message-enter max-w-3xl mx-auto w-full px-5 py-2">
        <div className="flex justify-end">
          <div className="max-w-[75%]">
            <div className="bg-[#0d1826] border border-[#1e3045] px-4 py-3">
              <p className="text-[13px] text-[#c8d8e8] leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
            <div className="flex justify-end mt-1">
              <span className="text-[10px] font-mono text-[#2d4050]">{time}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="message-enter max-w-3xl mx-auto w-full px-5 py-2 group">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0 w-7 h-7 border border-[#1a2535] flex items-center justify-center mt-0.5">
          <span className="text-[9px] font-mono text-[#0ea5e9] font-semibold">AI</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-[#0b1420] border border-[#1a2535] border-l-[#0ea5e9] border-l-2 px-4 py-3">
            <div className="prose-custom">{parseMarkdown(message.content)}</div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-1">
            <span className="text-[10px] font-mono text-[#2d4050]">{time}</span>
            <button
              onClick={handleCopy}
              className="text-[10px] font-mono text-[#2d4050] hover:text-[#0ea5e9] transition-colors opacity-0 group-hover:opacity-100 duration-150"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
