import { useRef, useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import { HABIT_MAX_COUNT, HABIT_NAME_MAX_LENGTH } from "../constants/habit";
import { joinClassNames } from "../utils/className";
import { getErrorMessage } from "../utils/error";
import "./HabitEditModal.css";

// 습관 목록 수정 모달 (추가 · 이름 수정 · 삭제를 모았다가 "수정 완료"에 한 번에 저장)
// - onSave : [{ id, name }] 목록을 받아 저장 (id가 없으면 새 습관, 목록에서 뺀 습관은 삭제)
function HabitEditModal({ habits, onSave, onClose }) {
  const [items, setItems] = useState(() => habits.map(({ id, name }) => ({ key: id, id, name })));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const newKeyRef = useRef(0); // 새 습관은 id가 없어서 목록 key를 따로 만듦

  // 이름을 고치거나 지우면 이전 에러 문구는 숨기기
  const handleNameChange = (key, name) => {
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, name } : item)));
    setError("");
  };

  const handleDelete = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
    setError("");
  };

  const handleAdd = () => {
    newKeyRef.current += 1;
    setItems((prev) => [...prev, { key: `new-${newKeyRef.current}`, name: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // 이름이 빈 습관이 있으면 저장하지 않고 그 칸으로 이동
    const blankItem = items.find((item) => !item.name.trim());
    if (blankItem) {
      setError("습관 이름을 입력해 주세요");
      document.getElementById(`habit-${blankItem.key}`).focus();
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await onSave(items.map(({ id, name }) => ({ id, name: name.trim() })));
    } catch (err) {
      setError(getErrorMessage(err, "습관 목록을 저장하지 못했어요."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal labelId="habit-edit-title" onClose={onClose} className="habit-edit">
      <form className="habit-edit-form" onSubmit={handleSubmit} noValidate>
        <h2 className="habit-edit-title" id="habit-edit-title">
          습관 목록
        </h2>

        <ul className="habit-edit-list">
          {items.map((item, index) => {
            const isInvalid = Boolean(error) && !item.name.trim();
            return (
              <li key={item.key} className="habit-edit-item">
                <label className="visually-hidden" htmlFor={`habit-${item.key}`}>
                  습관 {index + 1} 이름
                </label>
                <input
                  className={joinClassNames(
                    "habit-edit-input",
                    !item.name && "habit-edit-input-empty",
                  )}
                  id={`habit-${item.key}`}
                  value={item.name}
                  onChange={(e) => handleNameChange(item.key, e.target.value)}
                  maxLength={HABIT_NAME_MAX_LENGTH}
                  aria-invalid={isInvalid}
                  aria-describedby={isInvalid ? "habit-edit-error" : undefined}
                  autoFocus={!item.id}
                />
                <button
                  type="button"
                  className="habit-edit-delete"
                  onClick={() => handleDelete(item.key)}
                  aria-label={`${item.name || "새 습관"} 삭제`}
                >
                  <img src="/images/icons/ic_trash.svg" alt="" width="24" height="24" />
                </button>
              </li>
            );
          })}
        </ul>

        {items.length < HABIT_MAX_COUNT && (
          <button type="button" className="habit-edit-add" onClick={handleAdd}>
            <img src="/images/icons/ic_plus_24_gray.svg" alt="" width="24" height="24" />
            <span className="visually-hidden">습관 추가</span>
          </button>
        )}

        {error && (
          <p className="habit-edit-error" id="habit-edit-error" role="alert">
            {error}
          </p>
        )}

        <div className="habit-edit-actions">
          <Button variant="secondary" onClick={onClose}>
            취소
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            수정 완료
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default HabitEditModal;
