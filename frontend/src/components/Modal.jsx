import { useLayoutEffect, useRef } from "react";
import { joinClassNames } from "../utils/className";
import "./Modal.css";

// 공통 모달 (<dialog>.showModal : 뒤 화면은 누르거나 포커스할 수 없음)
// - 열고 닫는 상태는 부모가 관리 (모달을 그리면 열리고, 그리지 않으면 닫힘)
// - labelId : 모달 제목 요소의 id (스크린 리더가 모달 이름으로 읽음)
function Modal({ labelId, onClose, className, children }) {
  const dialogRef = useRef(null);

  // 화면에 붙자마자 모달로 열고, 사라지기 직전에 닫기 (닫히면 모달을 연 버튼으로 포커스가 돌아감)
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  // Esc → 브라우저가 바로 닫지 않도록 막고 onClose로 (닫는 방법을 한 곳에서 관리)
  const handleCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={joinClassNames("modal", className)}
      aria-labelledby={labelId}
      onCancel={handleCancel}
    >
      {children}
    </dialog>
  );
}

export default Modal;
