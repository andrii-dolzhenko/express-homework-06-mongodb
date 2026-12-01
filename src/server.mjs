import { app } from './app.mjs'
import { connectToDatabase } from './config/database.mjs'
import { startServer } from './config/serverLifecycle.mjs'

const PORT = 3000

const { server, shutdown } = await startServer({
  app,
  connect: connectToDatabase,
  port: PORT
}).catch(() => {
  console.error('[SERVER] Startup failed: check database connection and HTTP port')
  process.exit(1)
})

console.log('[DATABASE] MongoDB Atlas connected')
console.log(`Server running at http://localhost:${PORT}`)
console.log(`\nRoutes:
  GET                 /
  GET, POST           /users, /articles
  GET                 /articles/database
  GET, PUT, DELETE    /users/:userId, /articles/:articleId
  POST                /users/strict, /articles/strict
  GET, DELETE         /session
  GET                 /demo, /demo/icon
  GET, POST           /theme
  POST                /auth/register, /auth/login, /auth/logout
  GET                 /auth/me (Passport session)
  GET                 /protected (Passport-protected)
  GET                 /favicon.ico, /assets/...`)

async function handleShutdown() {
  try {
    await shutdown()
    console.log('[SERVER] Shutdown complete')
  } catch {
    console.error('[SERVER] Shutdown failed')
    process.exitCode = 1
  }
}

process.on('SIGINT', handleShutdown)
process.on('SIGTERM', handleShutdown)

export { server, app }
