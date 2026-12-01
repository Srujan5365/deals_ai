import axios from 'axios'

export const apiClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('deals_ai_token')
      localStorage.removeItem('deals_ai_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)
