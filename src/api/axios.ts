import axios from 'axios'

const axiosClient = axios.create({
  baseURL: 'http://172.235.235.11/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosClient.interceptors.request.use((config) => {
  const username = localStorage.getItem('username')

  if (!username) return Promise.reject(new Error('Authentication failed!'))

  config.headers.username = username
  return config
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API error:', error)
    return Promise.reject(error)
  },
)

export default axiosClient
