import axios from 'axios'

// One shared axios instance, so every API call uses the same base URL, headers and timeout.
export const apiClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
})
