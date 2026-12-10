import { useEffect, useState } from "react";

// API 데이터 불러오기 공통 (스터디 상세 · 습관 기록표 · 오늘의 습관)
// - fetcher : id를 받아 API를 부르는 함수 (예: getStudy), id가 바뀌면 다시 불러오기
function useFetch(fetcher, id) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [prevId, setPrevId] = useState(id);

  // 다른 id로 바뀌면 이전 데이터 지우기 (잠깐이라도 이전 스터디가 보이지 않도록)
  if (id !== prevId) {
    setPrevId(id);
    setData(null);
    setError(null);
  }

  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const result = await fetcher(id);
        if (ignore) return;
        setData(result);
      } catch (err) {
        if (ignore) return;
        setError(err);
      }
    };

    loadData();

    return () => {
      ignore = true;
    };
  }, [fetcher, id]);

  const isLoading = !data && !error;

  return { data, setData, error, isLoading };
}

export default useFetch;
