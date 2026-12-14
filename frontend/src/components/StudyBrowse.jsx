import { useState } from "react";
import useStudyList from "../hooks/useStudyList";
import Button from "./Button";
import LoadErrorText from "./LoadErrorText";
import LoadingText from "./LoadingText";
import SearchForm from "./SearchForm";
import SortDropdown from "./SortDropdown";
import StudyCard from "./StudyCard";
import { canAnimate } from "../hooks/useReveal";
import { ORDER_BY, STUDY_PAGE_SIZE } from "../constants/study";
import { joinClassNames } from "../utils/className";
import "./StudyBrowse.css";

// 스터디 둘러보기 (검색 · 정렬 · 더보기)
function StudyBrowse() {
  // 카드 나타나기는 목록을 처음 그릴 때 보이는 탭이면만 (숨은 탭에서는 애니메이션이 멈춰 카드가 투명하게 남음 · 동작 줄이기면 바로)
  const [isEntering] = useState(canAnimate);
  const [keyword, setKeyword] = useState("");
  const [searchKey, setSearchKey] = useState(0); // 검색어 지우기 → 검색 칸을 새로 그려 비우기
  const [orderBy, setOrderBy] = useState(ORDER_BY.RECENT);
  const [page, setPage] = useState(1);

  const { studies, isLoading, error, hasMore, reload } = useStudyList({ page, orderBy, keyword });

  const isEmpty = !isLoading && !error && studies.length === 0;
  // 카드가 하나도 없을 때 안내 문구는 섹션 가운데 (불러오는 중은 도구 아래)
  const isNoticeCentered = !isLoading && studies.length === 0;

  // 검색어 · 정렬이 바뀌면 첫 페이지부터 다시
  const handleSearch = (nextKeyword) => {
    setKeyword(nextKeyword);
    setPage(1);
  };

  // 검색 결과가 없을 때 "검색어 지우기" → 검색 칸을 비우고 전체 목록으로
  const handleClearSearch = () => {
    setSearchKey((prev) => prev + 1);
    handleSearch("");
  };

  const handleOrderChange = (nextOrderBy) => {
    setOrderBy(nextOrderBy);
    setPage(1);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <section
      className={joinClassNames(
        "panel",
        "study-browse",
        studies.length === 0 && "study-browse-no-list",
      )}
      aria-labelledby="study-browse-title"
    >
      <div className="study-browse-header">
        <h2 className="section-title" id="study-browse-title">
          스터디 둘러보기
        </h2>
        <div className="study-browse-tools">
          <SearchForm key={searchKey} onSearch={handleSearch} />
          <SortDropdown value={orderBy} onChange={handleOrderChange} />
        </div>
      </div>

      {studies.length > 0 && (
        <ul className="study-browse-list">
          {studies.map((study, index) => (
            <li
              key={study.id}
              className={isEntering ? "card-enter" : undefined}
              style={{ "--stagger": index % STUDY_PAGE_SIZE }}
            >
              <StudyCard study={study} />
            </li>
          ))}
        </ul>
      )}

      {(isLoading || error || isEmpty) && (
        <p
          className={joinClassNames(
            "status-text",
            isNoticeCentered && "study-browse-empty",
            isEmpty && "status-empty",
            isEmpty && keyword && "status-empty-search",
          )}
        >
          {isLoading && <LoadingText />}
          {error && <LoadErrorText message="스터디 목록을 불러오지 못했어요." onRetry={reload} />}
          {isEmpty &&
            (keyword ? `"${keyword}"에 대한 검색 결과가 없어요` : "아직 둘러 볼 스터디가 없어요")}
          {isEmpty && keyword && (
            <Button
              variant="secondary"
              size="md"
              className="study-browse-clear"
              onClick={handleClearSearch}
            >
              검색어 지우기
            </Button>
          )}
        </p>
      )}

      {hasMore && !isLoading && (
        <Button
          variant="secondary"
          size="md"
          className="study-browse-more"
          onClick={handleLoadMore}
        >
          더보기
        </Button>
      )}
    </section>
  );
}

export default StudyBrowse;
