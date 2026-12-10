import { useEffect, useState } from "react";
import { getStudies } from "../api/studies";
import { STUDY_PAGE_SIZE } from "../constants/study";

// 더보기로 불러온 목록 뒤에 이어 붙이기 (그사이 새 스터디가 생겨 겹친 스터디는 빼고)
function appendStudies(prevStudies, nextStudies) {
  const prevIds = new Set(prevStudies.map((study) => study.id));
  return [...prevStudies, ...nextStudies.filter((study) => !prevIds.has(study.id))];
}

// 스터디 목록 (page 1은 새로 불러오고, 2부터는 이어 붙이기)
// - reload : 불러오지 못했을 때 "다시 불러오기" (같은 페이지를 다시 요청)
function useStudyList({ page, orderBy, keyword }) {
  const [studies, setStudies] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadStudies = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getStudies({ page, orderBy, keyword });
        if (ignore) return;
        setStudies((prev) => (page === 1 ? data.list : appendStudies(prev, data.list)));
        setTotalCount(data.totalCount);
      } catch (err) {
        if (ignore) return;
        if (page === 1) setStudies([]);
        setError(err);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    loadStudies();

    return () => {
      ignore = true;
    };
  }, [page, orderBy, keyword, reloadKey]);

  const reload = () => {
    setReloadKey((prev) => prev + 1);
  };

  // 더 불러올 페이지가 있으면 더보기 (불러온 개수가 아닌 페이지로 셈)
  // - 보는 사이 다른 곳에서 스터디가 생기면 겹친 스터디를 빼서 개수가 모자라도 버튼이 끝없이 남지 않게
  // - 에러가 나면 숨김 (같은 페이지를 다시 부르지 않고 건너뛰는 것을 막기 위해)
  const hasMore = !error && page * STUDY_PAGE_SIZE < totalCount;

  return { studies, isLoading, error, hasMore, reload };
}

export default useStudyList;
