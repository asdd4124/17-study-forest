import Button from "./Button";
import Modal from "./Modal";
import "./ConfirmModal.css";

// 확인 팝업 (Figma 「popup two-button」 : 묻는 문구 → [취소][확인])
// - description : 문구 아래 작은 안내 (무엇이 달라지는지)
// - 열리면 첫 버튼(취소)에 포커스 · Esc는 취소와 같음
function ConfirmModal({
  message,
  description,
  cancelLabel = "취소",
  confirmLabel = "확인",
  onCancel,
  onConfirm,
}) {
  return (
    <Modal labelId="confirm-modal-message" onClose={onCancel} className="confirm-modal">
      <p className="confirm-modal-message" id="confirm-modal-message">
        {message}
      </p>
      {description && <p className="confirm-modal-desc">{description}</p>}
      <div className="confirm-modal-actions">
        <Button variant="secondary" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

export default ConfirmModal;
