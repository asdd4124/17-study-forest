import { useState } from "react";
import { Outlet, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import Button from "./Button";
import LoadErrorText from "./LoadErrorText";
import LoadingText from "./LoadingText";
import NotFoundPage from "../pages/NotFoundPage";
import { getStudy } from "../api/studies";
import { isNotFoundError } from "../utils/error";

// 스터디를 불러오는 중 · 불러오지 못했을 때 화면 (없는 스터디는 404 페이지 · 못 불러오면 다시 불러오기 / 목록으로)
function StudyStatus({ error, onRetry }) {
  return isNotFoundError(error) ? (
    <NotFoundPage />
  ) : (
    <main id="main" className="page">
      <p className="status-text">
        {error ? (
          <LoadErrorText message="스터디를 불러오지 못했어요." onRetry={onRetry}>
            <Button to="/studies" variant="secondary" size="md">
              목록으로
            </Button>
          </LoadErrorText>
        ) : (
          <LoadingText />
        )}
      </p>
    </main>
  );
}

// 스터디 주소(/studies/:studyId/...) 공통 틀
// - 스터디를 한 번만 불러와서 아래 페이지들이 같이 사용 (useOutletContext)
// - editAccess : 상세 페이지 비밀번호 모달에서 확인한 수정용 비밀번호 { studyId, password }
//   (저장소에 남기지 않고 메모리에만 · 수정 페이지를 떠나면 지움)
function StudyLayout() {
  const { studyId } = useParams();
  const { data: study, setData: setStudy, error, reload } = useFetch(getStudy, studyId);
  const [editAccess, setEditAccess] = useState(null);

  return study ? (
    <Outlet context={{ study, setStudy, editAccess, setEditAccess }} />
  ) : (
    <StudyStatus error={error} onRetry={reload} />
  );
}

export default StudyLayout;
