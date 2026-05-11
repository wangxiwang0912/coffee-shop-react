import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvide = ({ children }) => {
  const [cart, setCart] = useState([]);

  // 加入购物车
  const addToCart = (item) => {
    const find = cart.find((i) => i.id === item.id);
    if (find) {
      setCart(
        cart.map((i) =>
          i.id === item.id ? { ...i, num: i.num + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, num: 1 }]);
    }
  };

  // 减少数量
  const minus = (item) => {
    if (item.num === 1) return;
    setCart(
      cart.map((i) =>
        i.id === item.id ? { ...i, num: i.num - 1 } : i
      )
    );
  };

  // 删除
  const remove = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  // 总价
  const total = () => {
    return cart.reduce((sum, cur) => sum + cur.price * cur.num, 0);
  };

 return (
    <CartContext.Provider value={{ cart, setCart, addToCart, minus, remove, total }}>
      {children}
    </CartContext.Provider>
  );
};