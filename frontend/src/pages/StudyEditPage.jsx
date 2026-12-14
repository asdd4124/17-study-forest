import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import useStudyAccess from "../hooks/useStudyAccess";
import PasswordModal from "../components/PasswordModal";
import StudyForm from "../components/StudyForm";
import { updateStudy } from "../api/studies";

// 스터디 수정 페이지 (/studies/:studyId/edit)
// - 수정 요청에 비밀번호가 필요 : 상세 페이지 모달에서 확인하고 왔으면 그 비밀번호로 바로 폼,
//   주소로 바로 들어왔거나 새로고침했으면 이 페이지에서 다시 확인
function StudyEditPage() {
  const { study, setStudy, editAccess, setEditAccess } = useOutletContext();
  const navigate = useNavigate();
  const { verify } = useStudyAccess(study.id);
  // 확인한 비밀번호 (수정 요청에 함께 보냄)
  const [password, setPassword] = useState(() =>
    editAccess?.studyId === study.id ? editAccess.password : "",
  );

  const studyPath = `/studies/${study.id}`;

  // 페이지를 떠나면 넘겨받은 비밀번호 지우기 (이 페이지 state로 옮겨 두었으므로)
  useEffect(() => () => setEditAccess(null), [setEditAccess]);

  // 비밀번호가 맞으면 수정 폼 보여 주기
  const handleVerify = async (inputPassword) => {
    await verify(inputPassword);
    setPassword(inputPassword);
  };

  // 수정 완료 → 바뀐 내용을 상세 페이지에도 반영하고 이동
  const handleUpdate = async ({ nickname, name, intro, background }) => {
    const updatedStudy = await updateStudy(study.id, {
      password,
      nickname,
      name,
      intro,
      background,
    });
    setStudy((prev) => ({ ...prev, ...updatedStudy }));
    navigate(studyPath);
  };

  const handleClose = () => {
    navigate(studyPath);
  };

  return (
    <main id="main" className="page page-form">
      {password ? (
        <StudyForm
          title="스터디 수정하기"
          submitLabel="수정 완료"
          initialValues={{
            nickname: study.nickname,
            name: study.name,
            intro: study.intro,
            background: study.background,
          }}
          onSubmit={handleUpdate}
        />
      ) : (
        <>
          <h1 className="visually-hidden">스터디 수정</h1>
          <PasswordModal
            study={study}
            submitLabel="수정하러 가기"
            onSubmit={handleVerify}
            onClose={handleClose}
          />
        </>
      )}
    </main>
  );
}

export default StudyEditPage;
