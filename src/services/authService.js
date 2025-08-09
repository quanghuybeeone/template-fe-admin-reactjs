import axiosInstance from './axiosInstance'

const authService = {
  login: (data) => axiosInstance.post('/auth/login', data),
  register: (data) => axiosInstance.post('/auth/register', data),
  getProfile: () => axiosInstance.get('/auth/profile'),
}

export default authService
