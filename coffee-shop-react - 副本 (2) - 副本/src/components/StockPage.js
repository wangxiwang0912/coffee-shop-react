import React, { useState, useEffect, useContext } from 'react';
import './StockPage.css';
import { AdminContext } from '../AdminContext';
import { useNavigate } from 'react-router-dom';

export default function StockPage() {
  const { isAdmin } = useContext(AdminContext);
  const navigate = useNavigate();

  // 👇 👇 管理员权限拦截（没登录进不去）
  useEffect(() => {
    if (!isAdmin) {
      alert('请先登录管理员！');
      navigate('/adminlogin');
    }
  }, [isAdmin, navigate]);

  // 初始库存数据
  const [stockList, setStockList] = useState([]); // 这里改成空，从本地读取

  // 新增/编辑表单状态
  const [form, setForm] = useState({
    id: '', name: '', unit: '', stock: '', price: '', warn: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // ==============================================
  // 👇 只加了这一段：页面加载时读取本地永久数据
  // ==============================================
  useEffect(() => {
    const localData = localStorage.getItem('stockList');
    if (localData) {
      setStockList(JSON.parse(localData));
    } else {
      // 第一次打开，用默认数据
      setStockList([
        { id: 1, name: '咖啡豆(阿拉比卡)', unit: 'kg', stock: 50, price: 80, warn: 10 },
        { id: 2, name: '全脂牛奶', unit: 'L', stock: 30, price: 12, warn: 5 },
        { id: 3, name: '糖浆(香草)', unit: '瓶', stock: 15, price: 35, warn: 3 },
        { id: 4, name: '纸杯(中杯)', unit: '个', stock: 200, price: 0.5, warn: 30 },
        { id: 5, name: '搅拌棒', unit: '包', stock: 80, price: 5, warn: 10 },
      ]);
    }
  }, []);

  // ==============================================
  // 👇 只加了这一段：数据变化自动永久保存
  // ==============================================
  useEffect(() => {
    if (stockList.length > 0) {
      localStorage.setItem('stockList', JSON.stringify(stockList));
    }
  }, [stockList]);

  // 表单输入处理
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // 提交（新增/保存）
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.stock) return alert('请完善必填项');
    const data = {
      ...form,
      id: isEdit ? form.id : Date.now(),
      stock: Number(form.stock),
      price: Number(form.price),
      warn: Number(form.warn)
    };
    if (isEdit) {
      setStockList(prev => prev.map(item => item.id === data.id ? data : item));
    } else {
      setStockList(prev => [...prev, data]);
    }
    resetForm();
  };

  // 编辑
  const handleEdit = (item) => {
    setForm(item);
    setIsEdit(true);
    setShowForm(true);
  };

  // 删除
  const handleDelete = (id) => {
    if (window.confirm('确定删除该库存项？')) {
      setStockList(prev => prev.filter(item => item.id !== id));
    }
  };

  // 重置表单
  const resetForm = () => {
    setForm({ id: '', name: '', unit: '', stock: '', price: '', warn: '' });
    setIsEdit(false);
    setShowForm(false);
  };

  // 库存预警判断
  const isWarn = (stock, warn) => stock <= warn;

  return (
    <div className="stock-page">
      <div className="stock-header">
        <h2>📦 库存管理</h2>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          ➕ 新增库存
        </button>
      </div>

      {/* 新增/编辑表单 */}
      {showForm && (
        <form className="stock-form" onSubmit={handleSubmit}>
          <h3>{isEdit ? '编辑库存' : '新增库存'}</h3>
          <div className="form-row">
            <label>名称：</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>单位：</label>
            <input name="unit" value={form.unit} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>库存：</label>
            <input type="number" name="stock" value={form.stock} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>单价：</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>预警值：</label>
            <input type="number" name="warn" value={form.warn} onChange={handleChange} />
          </div>
          <div className="form-btns">
            <button type="submit">{isEdit ? '保存' : '添加'}</button>
            <button type="button" onClick={resetForm}>取消</button>
          </div>
        </form>
      )}

      {/* 库存表格 */}
      <div className="stock-table-wrap">
        <table className="stock-table">
          <thead>
            <tr>
              <th>ID</th><th>名称</th><th>单位</th><th>库存</th><th>单价(元)</th><th>预警值</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            {stockList.map(item => (
              <tr key={item.id} className={isWarn(item.stock, item.warn) ? 'warn-row' : ''}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.unit}</td>
                <td>{item.stock}</td>
                <td>{item.price.toFixed(2)}</td>
                <td>{item.warn}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(item)}>编辑</button>
                  <button className="del-btn" onClick={() => handleDelete(item.id)}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}