import { useState, useEffect } from 'react';
import { getDrinksFromServer } from '../services/api';

export function useDrinks() {
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDrinksFromServer()
      .then(res => {
        setDrinks(res.data);
      })
      .catch(() => {
        // 连不上服务器就用你原来的本地数据，完全不崩
        setDrinks([
          { id: 1, name: "Латте", desc: "Кофе с молоком", price: 26, img: "/images/latte.jpg" },
          { id: 2, name: "Американо", desc: "Черный кофе", price: 20, img: "/images/americano.jpg" },
          { id: 3, name: "Капучино", desc: "Пышная пенка", price: 28, img: "/images/cappuccino.jpg" },
          { id: 4, name: "Эспрессо", desc: "Крепкий кофе", price: 24, img: "/images/espresso.jpg" },
        ]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { drinks, loading };
}