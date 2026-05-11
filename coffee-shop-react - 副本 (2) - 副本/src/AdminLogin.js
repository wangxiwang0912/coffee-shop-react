import { useState, useContext } from 'react'
import { AdminContext } from './AdminContext'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [pwd, setPwd] = useState('')
  const { adminLogin } = useContext(AdminContext)
  const navigate = useNavigate()

  const handleLogin = () => {
    const loginSuccess = adminLogin(username, pwd)
    if (loginSuccess) {
      alert('管理员登录成功！')
      navigate('/order')
      setTimeout(()=> window.location.reload(), 100)
    } else {
      alert('账号或密码错误！')
    }
  }

  return (
    <div style={{ width: '350px', margin: '70px auto', textAlign: 'center' }}>
      <h2>🔐 管理员登录</h2>
      <input
        placeholder=""
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ width: '100%', padding: '10px', margin: '10px 0' }}
      />
      <input
        type="password"
        placeholder=""
        value={pwd}
        onChange={(e) => setPwd(e.target.value)}
        style={{ width: '100%', padding: '10px', margin: '10px 0' }}
      />
      <button
        onClick={handleLogin}
        style={{ padding: '10px 25px', background: 'green', color: '#fff', border: 'none', borderRadius: 4 }}
      >
        登录后台
      </button>
    </div>
  )
}