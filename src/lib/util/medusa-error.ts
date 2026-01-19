export default function medusaError(error: any): never {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const baseURL = error?.config?.baseURL ?? ""
    const url = error?.config?.url ?? ""

    try {
      const u = new URL(url, baseURL)
      console.error("Resource:", u.toString())
    } catch {
      console.error("Resource:", baseURL ? `${baseURL}${url}` : url)
    }

    console.error("Response data:", error.response.data)
    console.error("Status code:", error.response.status)
    console.error("Headers:", error.response.headers)

    // Extracting the error message from the response data
    const rawMessage = error.response.data?.message ?? error.response.data
    const message =
      typeof rawMessage === "string" ? rawMessage : JSON.stringify(rawMessage)

    const formatted = message
      ? message.charAt(0).toUpperCase() + message.slice(1)
      : "Request failed"

    throw new Error(formatted.endsWith(".") ? formatted : `${formatted}.`)
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error("No response received: " + String(error.request))
  } else {
    // Something happened in setting up the request that triggered an Error
    throw new Error("Error setting up the request: " + String(error.message))
  }
}
