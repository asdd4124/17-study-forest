import { useEffect, useState } from "react";
import { getStudy } from "../api/studies";
import { getRecentStudyIds, removeRecentStudy } from "../utils/recentStudies";
import { isNotFoundError } from "../utils/error";

// 최근 조회한 스터디 (저장된 id 순서대로 상세 조회 → 포인트 · 이모지도 최신 값)
// - 404가 아닌 실패가 하나라도 있으면 error (본 스터디가 없는 것처럼 보이지 않게) → reload로 다시
// - 저장된 id가 없으면 처음부터 불러오는 중이 아님 (빈 안내가 바로 보이게)
function useRecentStudies() {
  const [studies, setStudies] = useState([]);
  const [isLoading, setIsLoading] = useState(() => getRecentStudyIds().length > 0);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadStudies = async () => {
      const ids = getRecentStudyIds();
      const results = await Promise.allSettled(ids.map((id) => getStudy(id)));
      if (ignore) return;

      // 그사이 삭제된 스터디(404)는 최근 목록에서도 지우기
      results.forEach((result, index) => {
        if (isNotFoundError(result.reason)) removeRecentStudy(ids[index]);
      });
      const failure = results.find(
        (result) => result.status === "rejected" && !isNotFoundError(result.reason),
      );
      setError(failure ? failure.reason : null);
      setStudies(
        failure
          ? []
          : results.filter((result) => result.status === "fulfilled").map((result) => result.value),
      );
      setIsLoading(false);
    };

    loadStudies();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = () => {
    setIsLoading(true);
    setError(null);
    setReloadKey((prev) => prev + 1);
  };

  return { studies, isLoading, error, reload };
}

export default useRecentStudies;
