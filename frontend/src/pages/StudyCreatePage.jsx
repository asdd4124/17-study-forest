import { useNavigate } from "react-router";
import StudyForm from "../components/StudyForm";
import { createStudy } from "../api/studies";
import { BACKGROUNDS } from "../constants/backgrounds";

const INITIAL_VALUES = {
  nickname: "",
  name: "",
  intro: "",
  background: BACKGROUNDS[0].value,
  password: "",
  passwordConfirm: "",
};

// 스터디 만들기 페이지 (/studies/new)
function StudyCreatePage() {
  const navigate = useNavigate();

  // 만들기 성공 → 만든 스터디의 상세 페이지로 (비밀번호 확인 값은 보내지 않음)
  const handleCreate = async ({ nickname, name, intro, background, password }) => {
    const study = await createStudy({ nickname, name, intro, background, password });
    navigate(`/studies/${study.id}`);
  };

  return (
    <main id="main" className="page page-form">
      <StudyForm
        title="스터디 만들기"
        submitLabel="만들기"
        initialValues={INITIAL_VALUES}
        hasPassword
        onSubmit={handleCreate}
      />
    </main>
  );
}

export default StudyCreatePage;
