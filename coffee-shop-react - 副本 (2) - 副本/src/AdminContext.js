import { useState, useEffect, createContext } from 'react'

export const AdminContext = createContext()

export function AdminProvider({children}) {
  // 读取登录状态
  const [isAdmin, setIsAdmin] = useState(()=>{
    return localStorage.getItem('isAdmin') === 'true'
  })

  // 专属账号密码校验
  const adminLogin = (username, pwd) => {
    // 这里就是你要的账号密码
    if(username.trim() === '12345' && pwd.trim() === '56789'){
      setIsAdmin(true)
      localStorage.setItem('isAdmin','true')
      return true
    }
    return false
  }

  // 退出登录
  const adminLogout = () => {
    setIsAdmin(false)
    localStorage.removeItem('isAdmin')
  }

  return (
    <AdminContext.Provider value={{isAdmin, adminLogin, adminLogout}}>
      {children}
    </AdminContext.Provider>
  )
}