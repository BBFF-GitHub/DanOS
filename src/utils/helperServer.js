/** Calls one of the Python servers. Errors carry the HTTP status, or none if the server couldn't be reached. */
export async function fetchFromServer(url, options) {
  let response

  try {
    response = await fetch(url, options)
  } catch {
    throw new Error("the server isn't running. Start DanOS with run.cmd")
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw Object.assign(new Error(data.error || `HTTP ${response.status}`), { status: response.status })
  }

  return data
}
