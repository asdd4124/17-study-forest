import { useState } from "react";
import "./SearchForm.css";

// 스터디 이름 검색 (Enter로 검색)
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
        src="/images/icons/ic-search.svg"
        alt=""
        width="24"
        height="24"
      />
      <input
        className="search-form-input"
        id="study-search"
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="검색"
      />
    </form>
  );
}

export default SearchForm;
