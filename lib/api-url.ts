/** Address of the backend, for the server and the browser. */
export const API = (process.env.NEXT_PUBLIC_API_URL?.trim() || 'https://backend.sayedsafi.me/api').replace(/\/$/, '')
