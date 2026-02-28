import React, { useState, useCallback } from 'react'
import ChatHeader from './components/ChatHeader'
import MessageList from './components/MessageList'
import ChatInput from './components/ChatInput'

const API_BASE = import.meta.env.VITE_API_URL || ''

export default function App() {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(
    async (content) => {
      if (!content.trim() || isLoading) return

      const userMessage = {
        id: Date.now(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date().toISOString(),
      }

      const updatedMessages = [...messages, userMessage]
      setMessages(updatedMessages)
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(`${API_BASE}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages.map(({ role, content }) => ({ role, content })),
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Server error')
        }

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: data.message.role,
            content: data.message.content,
            timestamp: new Date().toISOString(),
          },
        ])
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    },
    [messages, isLoading]
  )

  function clearConversation() {
    setMessages([])
    setError(null)
  }

  return (
    <div className="flex flex-col h-full bg-[#060a0e]">
      <ChatHeader
        onClear={clearConversation}
        hasMessages={messages.length > 0}
      />
      <MessageList
        messages={messages}
        isLoading={isLoading}
        error={error}
        onSuggestedPrompt={sendMessage}
      />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  )
}
