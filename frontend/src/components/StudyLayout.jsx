import { Outlet, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import NotFoundPage from "../pages/NotFoundPage";
import { getStudy } from "../api/studies";
import { isNotFoundError } from "../utils/error";

// 스터디를 불러오는 중 · 불러오지 못했을 때 화면 (없는 스터디는 404 페이지)
function StudyStatus({ error }) {
  return isNotFoundError(error) ? (
    <NotFoundPage />
  ) : (
    <main className="page">
      <p className="status-text">{error ? "스터디를 불러오지 못했어요." : "불러오는 중..."}</p>
    </main>
  );
}

// 스터디 주소(/studies/:studyId/...) 공통 틀
// - 스터디를 한 번만 불러와서 아래 페이지들이 같이 사용 (useOutletContext)
function StudyLayout() {
  const { studyId } = useParams();
  const { data: study, setData: setStudy, error } = useFetch(getStudy, studyId);

  return study ? <Outlet context={{ study, setStudy }} /> : <StudyStatus error={error} />;
}

export default StudyLayout;
