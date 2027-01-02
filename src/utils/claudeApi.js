/** Local Claude API helper
 * Routes via the proxy in claudeProxy.js → https://api.anthropic.com/v1/messages
 * The proxy adds the API key. Never read the key in here: anything in src is sent to the browser.
 * 
 * SETUP: Add your free Anthropic API key to danos/.env.local
 *  ANTHROPIC_KEY=sk-ant-...
 * Get one at https://console.anthropic.com (free tier available)
 * Then restart: npm run dev */

// Global Variables
const MODEL = "claude-sonnet-4-6"

export async function claudeMessage(prompt, systemPrompt = '', maxTokens = 1000) {
  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: prompt }],
    ...(systemPrompt ? { system: systemPrompt } : {}),
  }

  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `HTTP ${res.status}`)
  }
  
  const reply = await res.json()
  if (reply.stop_reason === 'max_tokens') throw new Error('the reply was too long and got cut off')

  return reply.content?.find(block => block.type === 'text')?.text || ''
}
