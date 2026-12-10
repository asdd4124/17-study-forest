import { useEffect, useState } from "react";

const TOAST_DURATION = 3000; // 알림이 보이는 시간 (3초)

// 잠깐 보였다 사라지는 알림 (같은 문구를 다시 띄워도 처음부터 3초)
// - type : error(경고) · success(포인트 획득)
function useToast() {
  const [toast, setToast] = useState(null); // { id, type, message }

  useEffect(() => {
    if (!toast) return;

    const timerId = setTimeout(() => {
      setToast(null);
    }, TOAST_DURATION);

    return () => {
      clearTimeout(timerId);
    };
  }, [toast]);

  const showToast = (type, message) => {
    setToast({ id: Date.now(), type, message });
  };

  return { toast, showToast };
}

export default useToast;
