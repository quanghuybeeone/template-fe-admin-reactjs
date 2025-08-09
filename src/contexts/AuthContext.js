import { createContext, useContext, useState, useCallback } from 'react'

// 1. Tạo Context
const AuthContext = createContext(null)

// 2. Tạo Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null) // null = chưa đăng nhập

  // Giả lập đăng nhập (thực tế sẽ gọi API)
  const login = useCallback((userData) => {
    setUser(userData)
    // Có thể lưu vào localStorage/sessionStorage nếu cần
    localStorage.setItem('user', JSON.stringify(userData))
  }, [])

  // Đăng xuất
  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('user')
  }, [])

  // Kiểm tra trạng thái
  const isAuthenticated = !!user

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

// 3. Custom Hook để dùng gọn hơn
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth phải được dùng trong AuthProvider')
  }
  return context
}
