import { useEffect, useState } from "react";
import { getStudy } from "../api/studies";
import { getRecentStudyIds, removeRecentStudy } from "../utils/recentStudies";
import { isNotFoundError } from "../utils/error";

// 최근 조회한 스터디 (저장된 id 순서대로 상세 조회 → 포인트 · 이모지도 최신 값)
function useRecentStudies() {
  const [studies, setStudies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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
      setStudies(
        results.filter((result) => result.status === "fulfilled").map((result) => result.value),
      );
      setIsLoading(false);
    };

    loadStudies();

    return () => {
      ignore = true;
    };
  }, []);

  return { studies, isLoading };
}

export default useRecentStudies;
