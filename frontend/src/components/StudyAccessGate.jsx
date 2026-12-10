import { useNavigate, useOutletContext } from "react-router";
import useStudyAccess from "../hooks/useStudyAccess";
import PasswordModal from "./PasswordModal";

// 비밀번호를 확인한 스터디만 보여 주기 (주소로 바로 들어와도 비밀번호 모달)
// - 나가기 → 스터디 상세 페이지
function StudyAccessGate({ submitLabel, children }) {
  const { study } = useOutletContext();
  const { isVerified, verify } = useStudyAccess(study.id);
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(`/studies/${study.id}`);
  };

  return isVerified ? (
    children
  ) : (
    <main className="page">
      <h1 className="visually-hidden">비밀번호 확인</h1>
      <PasswordModal
        study={study}
        submitLabel={submitLabel}
        onSubmit={verify}
        onClose={handleClose}
      />
    </main>
  );
}

export default StudyAccessGate;
