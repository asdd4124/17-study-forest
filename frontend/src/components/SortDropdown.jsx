import { useRef } from "react";
import usePopover from "../hooks/usePopover";
import { SORT_OPTIONS } from "../constants/study";
import "./SortDropdown.css";

// 정렬 메뉴 (최근 순 · 오래된 순 · 많은 포인트 순 · 적은 포인트 순)
function SortDropdown({ value, onChange }) {
  const { isOpen, toggle, close, ref } = usePopover();
  const buttonRef = useRef(null);

  const selectedOption = SORT_OPTIONS.find((option) => option.value === value);

  // 고른 뒤 메뉴를 닫고 포커스는 정렬 버튼으로 (키보드 사용자가 위치를 잃지 않도록)
  const handleSelect = (nextValue) => {
    onChange(nextValue);
    close();
    buttonRef.current.focus();
  };

  return (
    <div className="sort-dropdown" ref={ref}>
      <button
        type="button"
        className="sort-dropdown-button"
        ref={buttonRef}
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <span className="visually-hidden">정렬 기준:</span>
        {selectedOption.label}
        <img
          className="sort-dropdown-arrow"
          src="/images/icons/ic-arrow-down.svg"
          alt=""
          width="24"
          height="24"
        />
      </button>

      {isOpen && (
        <ul className="sort-dropdown-menu">
          {SORT_OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className="sort-dropdown-item"
                onClick={() => handleSelect(option.value)}
                aria-current={option.value === value}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
