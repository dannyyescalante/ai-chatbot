import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
)
app.use(express.json())

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:5173',
  },
})

const SYSTEM_PROMPT = `You are a professional and concise AI assistant. Provide clear, accurate, and well-structured responses. When writing code, use proper markdown formatting with language identifiers in code blocks. Keep responses focused and avoid unnecessary filler.`

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid request: messages array required' })
    }

    if (messages.length > 50) {
      return res.status(400).json({ error: 'Conversation too long. Please start a new session.' })
    }

    const completion = await openai.chat.completions.create({
      model: process.env.MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(({ role, content }) => ({ role, content })),
      ],
      temperature: 0.7,
      max_tokens: 1500,
    })

    const reply = completion.choices[0].message
    res.json({ message: reply })
  } catch (error) {
    console.error('API error:', error.message)

    if (error.status === 401) {
      return res.status(401).json({ error: 'Invalid API key. Check your .env file.' })
    }
    if (error.status === 429) {
      return res.status(429).json({ error: 'Rate limit reached. Please wait a moment.' })
    }

    res.status(500).json({ error: 'Failed to get a response. Please try again.' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', model: process.env.MODEL })
})

if (!process.env.OPENROUTER_API_KEY) {
  console.error('Error: OPENROUTER_API_KEY is not set. Copy .env.example to .env and add your key.')
  process.exit(1)
}

if (!process.env.MODEL) {
  console.error('Error: MODEL is not set. Add a model name to your .env file.')
  process.exit(1)
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} — model: ${process.env.MODEL}`)
})
