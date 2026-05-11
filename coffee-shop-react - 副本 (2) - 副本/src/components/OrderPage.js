import React, { useState, useEffect, useContext } from 'react';
import './OrderPage.css';
import { AdminContext } from '../AdminContext';
import { useNavigate } from 'react-router-dom';

export default function OrderPage() {
  const { isAdmin } = useContext(AdminContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  // ==============================================
  // 👇 👇 只加了这段：没登录就不让进 👇 👇
  // ==============================================
  useEffect(() => {
    if (!isAdmin) {
      alert('请先登录管理员！');
      navigate('/adminlogin');
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    const localOrders = localStorage.getItem('orderList');
    if (localOrders) {
      const list = JSON.parse(localOrders);
      // 自动兼容新旧字段
      const fixList = list.map(item => ({
        ...item,
        total: item.total || item.amount
      }))
      setOrders(fixList);
    } else {
      setOrders([
        { id: 1, no: 'ORD20260424001', time: '2026-04-24 10:20', total: 52, status: '已完成' },
        { id: 2, no: 'ORD20260424002', time: '2026-04-24 11:05', total: 78, status: '待制作' },
        { id: 3, no: 'ORD20260424003', time: '2026-04-24 14:30', total: 46, status: '已完成' },
      ]);
    }
  }, []);

  return (
    <div className="order-page">
      <h2>📋 订单管理</h2>
      <div className="order-table-wrap">
        <table className="order-table">
          <thead>
            <tr>
              <th>订单ID</th><th>订单号</th><th>时间</th><th>金额(元)</th><th>状态</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.no || item.orderNo}</td>
                <td>{item.time}</td>
                <td>{Number(item.total).toFixed(2)}</td>
                <td>
                  <span className={`status ${item.status === '已完成' ? 'done' : 'wait'}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}