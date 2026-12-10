import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import useStudyAccess from "../hooks/useStudyAccess";
import Button from "../components/Button";
import HabitRecordTable from "../components/HabitRecordTable";
import PasswordModal from "../components/PasswordModal";
import PointBadge from "../components/PointBadge";
import StudyHeader from "../components/StudyHeader";
import { saveRecentStudy } from "../utils/recentStudies";
import "./StudyDetailPage.css";

// 비밀번호를 확인한 뒤 들어가는 페이지 (주소 · 버튼 글자 · 비밀번호 모달 버튼 글자)
const ENTER_PAGES = [{ path: "habits", label: "오늘의 습관", submitLabel: "오늘의 습관으로 가기" }];

// 스터디 상세 페이지 (/studies/:studyId)
function StudyDetailPage() {
  const { study } = useOutletContext();
  const navigate = useNavigate();
  const { isVerified, verify } = useStudyAccess(study.id);
  const [enterPage, setEnterPage] = useState(null); // 비밀번호 모달을 연 페이지 버튼

  // 최근 조회한 스터디 저장 (localStorage)
  useEffect(() => {
    saveRecentStudy(study.id);
  }, [study.id]);

  // 이 탭에서 이미 비밀번호를 확인했으면 바로 이동, 아니면 비밀번호 모달
  const handleEnterClick = (page) => {
    if (isVerified) navigate(`/studies/${study.id}/${page.path}`);
    else setEnterPage(page);
  };

  const handleEnterSubmit = async (password) => {
    await verify(password);
    navigate(`/studies/${study.id}/${enterPage.path}`);
  };

  const handleModalClose = () => {
    setEnterPage(null);
  };

  return (
    <main className="page">
      <article className="panel study-detail">
        <StudyHeader study={study}>
          {ENTER_PAGES.map((page) => (
            <Button key={page.path} variant="outline" onClick={() => handleEnterClick(page)}>
              {page.label}
            </Button>
          ))}
        </StudyHeader>

        <section className="study-detail-info" aria-labelledby="study-detail-intro">
          <h2 className="study-detail-label" id="study-detail-intro">
            소개
          </h2>
          <p className="study-detail-intro">{study.intro}</p>
        </section>

        <section className="study-detail-info" aria-labelledby="study-detail-points">
          <h2 className="study-detail-label" id="study-detail-points">
            현재까지 획득한 포인트
          </h2>
          <PointBadge points={study.points} />
        </section>

        <HabitRecordTable studyId={study.id} />
      </article>

      {enterPage && (
        <PasswordModal
          study={study}
          submitLabel={enterPage.submitLabel}
          onSubmit={handleEnterSubmit}
          onClose={handleModalClose}
        />
      )}
    </main>
  );
}

export default StudyDetailPage;
