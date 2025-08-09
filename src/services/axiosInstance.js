import axios from 'axios'
import { toast } from 'react-toastify'
import { API_URL } from '../constant'

const axiosInstance = axios.create({
  baseURL: API_URL
})

// Interceptor để tự động thêm token vào request
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = JSON.parse(localStorage.getItem('accessToken') || 'null')

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }

    // CHỈ set Content-Type nếu KHÔNG phải FormData
    if (!(config.data instanceof FormData)) {
      if (!config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'application/json'
      }
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor để xử lý lỗi response
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken')
      window.location.href = '/'
    }

    if (error.response?.status === 403) {
      toast.error('Bạn không có quyền truy cập')
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
