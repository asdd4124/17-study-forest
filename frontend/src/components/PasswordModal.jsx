import { useEffect, useRef, useState } from "react";
import useToast from "../hooks/useToast";
import Button from "./Button";
import Modal from "./Modal";
import PasswordInput from "./PasswordInput";
import StudyTitle from "./StudyTitle";
import Toast from "./Toast";
import { getErrorMessage, isWrongPasswordError } from "../utils/error";
import "./PasswordModal.css";

// 비밀번호 확인 모달 ("권한이 필요해요!", 틀리면 경고 토스트)
// - submitLabel : 확인 버튼 글자 ("오늘의 습관으로 가기" 등)
// - warning : 되돌릴 수 없는 요청(스터디 삭제)일 때 { title, message } → 묻는 제목 · 함께 사라지는 것 안내 · 빨간 확인 버튼
// - onSubmit : 입력한 비밀번호로 확인 · 삭제 등을 요청 (틀리면 401 에러를 던짐)
function PasswordModal({ study, submitLabel, warning, onSubmit, onClose }) {
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast, showToast } = useToast();
  const inputRef = useRef(null);

  // 모달이 열리면 비밀번호 칸으로 포커스
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      showToast("error", "비밀번호를 입력해 주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(password);
    } catch (err) {
      showToast(
        "error",
        isWrongPasswordError(err)
          ? "비밀번호가 일치하지 않습니다. 다시 입력해 주세요."
          : getErrorMessage(err, "요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal labelId="password-modal-title" onClose={onClose} className="password-modal">
      {/* "나가기"는 PC · 태블릿에서 제목 오른쪽, 모바일에서 맨 아래 (순서는 확인 버튼 다음) */}
      <form className="password-modal-form" onSubmit={handleSubmit} noValidate>
        {warning ? (
          <>
            <h2 className="password-modal-title" id="password-modal-title">
              {warning.title}
            </h2>
            <StudyTitle study={study} as="p" className="password-modal-study" />
            <p className="password-modal-warning">{warning.message}</p>
          </>
        ) : (
          <>
            <StudyTitle
              study={study}
              as="h2"
              className="password-modal-title"
              id="password-modal-title"
            />
            <p className="password-modal-desc">권한이 필요해요!</p>
          </>
        )}

        <PasswordInput
          ref={inputRef}
          id="password-modal-input"
          className="password-modal-input"
          label="비밀번호"
          value={password}
          onChange={handleChange}
          autoComplete="current-password"
          placeholder="비밀번호를 입력해 주세요"
        />

        <Button
          type="submit"
          variant={warning ? "danger" : "primary"}
          className="password-modal-submit"
          isLoading={isSubmitting}
        >
          {submitLabel}
        </Button>
        <Button variant="link" className="password-modal-close" onClick={onClose}>
          나가기
        </Button>
      </form>

      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} />}
    </Modal>
  );
}

export default PasswordModal;
