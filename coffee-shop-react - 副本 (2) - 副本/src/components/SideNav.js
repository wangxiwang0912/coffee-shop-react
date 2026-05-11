import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AdminContext } from '../AdminContext';

export default function SideNav() {
  const { isAdmin, adminLogout } = useContext(AdminContext);

  return (
    <div className="sidenav">
      <Link to="/">🏠 首页</Link>
      <Link to="/menu">☕ 饮品菜单</Link>
      <Link to="/cart">🛒 购物车</Link>

      {/* 只有管理员登录后才显示 */}
      {isAdmin && (
        <>
          <Link to="/order">📋 订单管理</Link>
          <Link to="/stock">📦 库存管理</Link>
          <button onClick={adminLogout} style={{ marginTop: '10px', color: 'red' }}>
            退出管理员
          </button>
        </>
      )}

      {/* 没登录就显示登录入口 */}
      {!isAdmin && (
        <Link to="/adminlogin">🔐 管理员登录</Link>
      )}
    </div>
  );
}