import { useState, useCallback } from "react";

import CounterA from "./CounterA";
import CounterB from "./CounterB";

export default function Counter() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // callback cố định - dependencies là rỗng []
  const increaseA = useCallback(() => {
    setCountA((prev) => prev + 1);
  }, []);

  const increaseB = useCallback(() => {
    setCountB((prev) => prev + 1);
  }, []);

  return (
    <div className="p-6">
      <CounterA value={countA} onIncrease={increaseA} />
      <CounterB value={countB} onIncrease={increaseB} />
    </div>
  );
}
