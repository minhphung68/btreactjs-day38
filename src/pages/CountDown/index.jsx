import { useEffect, useState, useRef } from "react";
import styles from "./CountDown.module.scss";

export default function CountDown() {
  const [count, setCount] = useState(10);

  // lưu interval id vào ref để không bị re-render
  const intervalRef = useRef(null);

  // hàm start countdown
  const startCountDown = () => {
    // xóa interval cũ nếu có
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        if (prev === 0) {
          clearInterval(intervalRef.current); // dừng khi = 0
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // chạy 1 lần khi mount
  useEffect(() => {
    startCountDown();

    // cleanup khi unmount
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleReset = () => {
    setCount(10);
    startCountDown();
  };

  return (
    <div className="p-6 text-center">
      <h2 className="mb-4 text-2xl font-bold">Count is {count}</h2>
      <button
        onClick={handleReset}
        className="rouded mt-2 bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Reset
      </button>
    </div>
  );
}
