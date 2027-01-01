// Passes Claude requests from the app on to Anthropic, adding the API key here so that it never reaches the browser.
// The app calls it through src/utils/claudeApi.js.

const PROXY_PATH = '/api/claude'

// The only site that may use the key, or any page open in the browser could spend its credit
const DANOS_ORIGIN = 'http://localhost:5173'

// Errors look the same as Anthropic's own
function sendError(response, status, message) {
  response.writeHead(status, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify({ error: { message } }))
}

/** A Vite plugin that sets up the proxy. apiKey is ANTHROPIC_KEY from .env.local. */
export function claudeProxy(apiKey) {
  // Browsers say which site a request came from. Tools that don't are allowed, as they are by the Python servers.
  function checkRequest({ headers: { origin = DANOS_ORIGIN } }, response, next) {
    if (origin !== DANOS_ORIGIN) sendError(response, 403, 'Only DanOS can use this.')
    else if (!apiKey) sendError(response, 503, 'Add ANTHROPIC_KEY to .env.local, then restart DanOS.')
    else next()
  }

  const addCheck = server => { server.middlewares.use(PROXY_PATH, checkRequest) }

  return {
    name: 'claude-proxy',
    config: () => ({
      server: {
        proxy: {
          // Only this exact path, so that nothing gets past the check
          [`^${PROXY_PATH}$`]: {
            target: 'https://api.anthropic.com',
            changeOrigin: true,
            rewrite: () => '/v1/messages',
            headers: {
              'x-api-key': apiKey,
              'anthropic-version': '2023-06-01',
              'anthropic-dangerous-direct-browser-access': 'true',
            },
          },
        },
      },
    }),
    configureServer: addCheck,
    configurePreviewServer: addCheck,
  }
}
