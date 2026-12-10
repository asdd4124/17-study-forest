import { useEffect, useRef, useState } from "react";

// 버튼으로 여닫는 메뉴 (열려 있을 때 바깥을 누르거나 Esc를 누르면 닫기)
// - ref : 메뉴 전체(버튼 + 목록)를 감싼 요소에 연결
// - buttonRef : 여닫는 버튼에 연결 (Esc · 항목 선택으로 닫으면 포커스를 버튼으로)
function usePopover() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const buttonRef = useRef(null);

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
        buttonRef.current?.focus();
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

  // 닫고 포커스는 여닫는 버튼으로 (키보드 사용자가 위치를 잃지 않도록)
  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return { isOpen, toggle, close, ref, buttonRef };
}

export default usePopover;
