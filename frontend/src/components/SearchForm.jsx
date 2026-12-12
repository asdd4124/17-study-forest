import { useState } from "react";
import { NAME_MAX_LENGTH } from "../constants/study";
import "./SearchForm.css";

// 스터디 이름 검색 (Enter로 검색)
// - 검색어는 스터디 이름 최대 글자 수(30)까지 : 더 긴 검색어는 맞는 이름이 없고, 아주 길면 서버가 요청을 받지 못함(431)
function SearchForm({ onSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="study-search">
        스터디 이름 검색
      </label>
      <img
        className="search-form-icon"
        src="/images/icons/ic_search.svg"
        alt=""
        width="18"
        height="18"
      />
      <input
        className="search-form-input"
        id="study-search"
        type="search"
        value={value}
        onChange={handleChange}
        maxLength={NAME_MAX_LENGTH}
        placeholder="검색"
      />
    </form>
  );
}

export default SearchForm;
