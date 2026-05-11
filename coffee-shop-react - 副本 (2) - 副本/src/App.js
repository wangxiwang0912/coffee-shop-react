import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import { CartProvide } from './components/Context';
// 👇 新增管理员相关
import { AdminProvider } from './AdminContext';
import AdminLogin from './AdminLogin';

import Header from './components/Header';
import SideNav from './components/SideNav';
import Footer from './components/Footer';
import Home from './components/Home';
import MenuPage from './components/MenuPage';
import OrderPage from './components/OrderPage';
import StockPage from './components/StockPage';
import Cart from './components/Cart';

function App() {
  return (
    <Router>
      {/* 👇 这里包上管理员权限 */}
      <AdminProvider>
        <CartProvide>
          <div className="app">
            <Header />
            <div className="main">
              <SideNav />
              <div className="content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/order" element={<OrderPage />} />
                  <Route path="/stock" element={<StockPage />} />
                  <Route path="/cart" element={<Cart />} />
                  {/* 👇 新增登录路由 */}
                  <Route path="/adminlogin" element={<AdminLogin />} />
                </Routes>
              </div>
            </div>
            <Footer />
          </div>
        </CartProvide>
      </AdminProvider>
    </Router>
  );
}

export default App;