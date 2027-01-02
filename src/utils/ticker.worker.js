const TICK_MS = 1000

// Runs in the background for useFocusTimer, sending it a message every second until it's stopped
setInterval(() => postMessage(null), TICK_MS)
