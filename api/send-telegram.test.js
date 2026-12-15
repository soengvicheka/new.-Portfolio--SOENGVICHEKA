import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import handler from './send-telegram.js'

const originalToken = process.env.TELEGRAM_BOT_TOKEN
const originalChatId = process.env.TELEGRAM_CHAT_ID
const originalFetch = globalThis.fetch

beforeEach(() => {
  process.env.TELEGRAM_BOT_TOKEN = '123456:test-token'
  process.env.TELEGRAM_CHAT_ID = '987654321'
  globalThis.fetch = async () => ({ json: async () => ({ ok: true }) })
})

afterEach(() => {
  if (originalToken === undefined) delete process.env.TELEGRAM_BOT_TOKEN
  else process.env.TELEGRAM_BOT_TOKEN = originalToken
  if (originalChatId === undefined) delete process.env.TELEGRAM_CHAT_ID
  else process.env.TELEGRAM_CHAT_ID = originalChatId
  globalThis.fetch = originalFetch
})

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(body) {
      this.body = body
      return this
    },
    end() {
      this.ended = true
    },
  }
}

async function submit(body) {
  const res = createResponse()
  await handler({ method: 'POST', body }, res)
  return res
}

test('sends the contact form to the configured Telegram chat', async () => {
  let request
  globalThis.fetch = async (url, options) => {
    request = { url, options }
    return { json: async () => ({ ok: true }) }
  }

  const res = await submit({
    name: 'Test Sender',
    email: 'sender@example.com',
    subject: 'Portfolio contact',
    message: 'Please contact me about a project.',
  })

  assert.equal(res.statusCode, 200)
  assert.deepEqual(res.body, { ok: true })
  assert.equal(request.url, 'https://api.telegram.org/bot123456:test-token/sendMessage')
  assert.equal(request.options.method, 'POST')
  assert.deepEqual(JSON.parse(request.options.body), {
    chat_id: '987654321',
    text: 'New contact form message from Test Sender (sender@example.com)\nSubject: Portfolio contact\n\nPlease contact me about a project.',
  })
})

test('returns a clear setup error when Telegram credentials are missing', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN
  let fetchCalled = false
  globalThis.fetch = async () => {
    fetchCalled = true
    return { json: async () => ({ ok: true }) }
  }

  const res = await submit({})

  assert.equal(res.statusCode, 503)
  assert.equal(res.body.code, 'NOT_CONFIGURED')
  assert.equal(fetchCalled, false)
})

test('explains that a private Telegram chat needs a numeric chat ID', async () => {
  globalThis.fetch = async () => ({
    json: async () => ({ ok: false, description: 'Bad Request: chat not found' }),
  })

  const res = await submit({
    name: 'Test Sender',
    email: 'sender@example.com',
    subject: 'Portfolio contact',
    message: 'Please contact me about a project.',
  })

  assert.equal(res.statusCode, 502)
  assert.equal(res.body.code, 'CHAT_NOT_FOUND')
  assert.match(res.body.error, /numeric chat ID/)
})
