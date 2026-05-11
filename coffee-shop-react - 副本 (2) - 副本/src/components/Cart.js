import { useContext, useState } from 'react';
import { CartContext } from './Context';

export default function Cart() {
  const { cart, addToCart, minus, remove, total, setCart } = useContext(CartContext);
  const [showPay, setShowPay] = useState(false);

  // 付款逻辑 —— 已经完全修好，不会报错
  const paySuccess = () => {
    alert(`付款成功！本次共支付 ¥${total()}`);

    // 生成订单（和订单页面完全匹配）
    const order = {
      id: Date.now(),
      no: "ORD" + Date.now(),
      time: new Date().toLocaleString(),
      total: total(),
      status: "已完成"
    };

    // 保存订单到本地
    const oldOrders = JSON.parse(localStorage.getItem("orderList") || "[]");
    oldOrders.unshift(order);
    localStorage.setItem("orderList", JSON.stringify(oldOrders));

    setCart([]);
    setShowPay(false);
  }

  if(cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>我的购物车</h2>
        <p style={{textAlign:'center',fontSize:'18px',color:'#666'}}>购物车暂无商品</p>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h2>我的购物车</h2>
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <div>
            <h3>{item.name}</h3>
            <p>¥ {item.price} × {item.num}</p>
          </div>
          <div className="count-box">
            <button onClick={() => minus(item)}>-</button>
            <span>{item.num}</span>
            <button onClick={() => addToCart(item)}>+</button>
          </div>
          <button className="del-btn" onClick={() => remove(item.id)}>删除</button>
        </div>
      ))}

      <h3 className="total-text">合计：¥ {total()}</h3>

      <div style={{textAlign:'center',margin:'30px 0'}}>
        <button className="pay-main-btn" onClick={()=>setShowPay(true)}>立即结算付款</button>
      </div>

      {/* 付款弹窗 */}
      {showPay && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}}>
          <div style={{background:'white',padding:'35px',borderRadius:'10px',textAlign:'center'}}>
            <h3>确认订单付款</h3>
            <p style={{fontSize:'20px',color:'red',margin:'20px 0'}}>应付金额：¥ {total()}</p>
            <div style={{display:'flex',gap:'15px',justifyContent:'center'}}>
              <button onClick={()=>setShowPay(false)} style={{padding:'8px 18px',border:'none',borderRadius:'4px',background:'#ccc'}}>取消</button>
              <button onClick={paySuccess} style={{padding:'8px 18px',border:'none',borderRadius:'4px',background:'green',color:'white'}}>确认付款</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}