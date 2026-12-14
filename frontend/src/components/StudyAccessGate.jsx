import { useNavigate, useOutletContext } from "react-router";
import useStudyAccess from "../hooks/useStudyAccess";
import PasswordModal from "./PasswordModal";

// 비밀번호를 확인한 스터디만 보여 주기 (주소로 바로 들어와도 비밀번호 모달)
// - 쓰는 중에 입장 표가 만료되면 화면은 그대로 두고 같은 모달을 위에 (맞히면 실패한 요청을 다시 보냄)
// - 나가기 → 스터디 상세 페이지
function StudyAccessGate({ submitLabel, children }) {
  const { study } = useOutletContext();
  const { isVerified, isAsking, verify, cancelAsking } = useStudyAccess(study.id);
  const navigate = useNavigate();

  const handleClose = () => {
    cancelAsking();
    navigate(`/studies/${study.id}`);
  };

  const passwordModal = (
    <PasswordModal
      study={study}
      submitLabel={submitLabel}
      onSubmit={verify}
      onClose={handleClose}
    />
  );

  return isVerified ? (
    <>
      {children}
      {isAsking && passwordModal}
    </>
  ) : (
    <main id="main" className="page">
      <h1 className="visually-hidden">비밀번호 확인</h1>
      {passwordModal}
    </main>
  );
}

export default StudyAccessGate;
