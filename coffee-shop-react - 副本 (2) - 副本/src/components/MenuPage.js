// useDemo 是默认导出 → 不带 { }
import useDemo from '../hooks/useDemo';

// useDrinks 是命名导出 → 带 { }
import { useDrinks } from '../hooks/useDrinks';
import { useContext, useState, useEffect } from 'react'; // 只加2个钩子
import { CartContext } from './Context';

// ========== 实验4：新建子组件 + 使用 props（完全不影响你原有功能） ==========
function DrinkCard({ item, addToCart }) {
  return (
    <div className="drink-card" key={item.id}>
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p className="desc">{item.desc}</p>
      <p className="price">¥ {item.price}</p>
      <button className="add-btn" onClick={() => addToCart(item)}>
        加入购物车
      </button>
    </div>
  );
}

// ========== 实验4：自定义钩子（满足作业要求） ==========
function useMenuLoad() {
  const [loading, setLoading] = useState(true);

  // useEffect 副作用（实验必写）
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return { loading };
}

// ==================== 你原来的代码 100% 完全不动 ====================
export default function MenuPage() {
// 调用实验4原来的自定义钩子
const { tip } = useDemo();
// 调用对接Spring Boot的后端钩子
const { drinks: list, loading: serverLoading } = useDrinks();
const { addToCart } = useContext(CartContext);

// 实验4：保留你原来的自定义钩子 完全不动
const { loading: pageLoading } = useMenuLoad();
const isLoading = pageLoading || serverLoading;

  // const list = [
  //   {
  //     id: 1,
  //     name: '拿铁',
  //     desc: '牛奶+咖啡丝滑口感',
  //     price: 26,
  //     img: '/images/latte.jpg'
  //   },
  //   {
  //     id: 2,
  //     name: '美式',
  //     desc: '清爽黑咖啡',
  //     price: 20,
  //     img: '/images/americano.jpg'
  //   },
  //   {
  //     id: 3,
  //     name: '卡布奇诺',
  //     desc: '绵密奶泡咖啡',
  //     price: 28,
  //     img: '/images/cappuccino.jpg'
  //   },
  //   {
  //     id: 4,
  //     name: '浓缩咖啡',
  //     desc: '浓郁醇厚意式',
  //     price: 24,
  //     img: '/images/espresso.jpg'
  //   }
  // ];

  return (
    <div className="menu-page">
      <h2>饮品菜单</h2>

      {/* 实验4：加载效果 */}
      {isLoading && <p>Загрузка меню...</p>}

      <div className="drink-grid">
        {list.map(item => (
          // 实验4：使用 props 传递数据
          <DrinkCard 
            key={item.id} 
            item={item} 
            addToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
}