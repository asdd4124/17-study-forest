import { useEffect, useState } from "react";

// 현재 시각 (1초마다 다시 그리기)
function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return now;
}

export default useNow;
