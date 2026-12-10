import { useEffect, useRef, useState } from "react";

// 버튼으로 여닫는 메뉴 (열려 있을 때 바깥을 누르거나 Esc를 누르면 닫기)
// - ref : 메뉴 전체(버튼 + 목록)를 감싼 요소에 연결
function usePopover() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  const close = () => {
    setIsOpen(false);
  };

  return { isOpen, toggle, close, ref };
}

export default usePopover;
