import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function telegramDevApi() {
  return {
    name: 'telegram-dev-api',
    apply: 'serve',
    config(_config, { mode }) {
      const env = loadEnv(mode, process.cwd(), '')
      process.env.TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || env.TELEGRAM_BOT_TOKEN || ''
      process.env.TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || env.TELEGRAM_CHAT_ID || ''
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/send-telegram') return next()

        const chunks = []
        req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
        req.on('error', next)
        req.on('end', async () => {
          try {
            const { default: handler } = await import('./api/send-telegram.js')
            const response = {
              setHeader: (name, value) => res.setHeader(name, value),
              status(code) {
                res.statusCode = code
                return this
              },
              json(body) {
                res.setHeader('Content-Type', 'application/json; charset=utf-8')
                res.end(JSON.stringify(body))
                return this
              },
              end: () => res.end(),
            }

            await handler(
              { method: req.method, body: Buffer.concat(chunks).toString('utf8') },
              response,
            )
          } catch (error) {
            next(error)
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), telegramDevApi()],
})
