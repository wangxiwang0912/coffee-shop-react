// src/hooks/useDemo.js —— 实验4专用自定义钩子，不影响你原有代码
import { useState, useEffect } from 'react';

export default function useDemo() {
  // 用 useState 创建状态
  const [tip, setTip] = useState("");

  // 用 useEffect 实现副作用（实验4必写）
  useEffect(() => {
    setTip("实验4：自定义钩子加载完成");
  }, []);

  // 返回状态，给组件用
  return { tip };
}