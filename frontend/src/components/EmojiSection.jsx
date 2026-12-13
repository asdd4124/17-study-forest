import { lazy, Suspense } from "react";
import usePopover from "../hooks/usePopover";
import EmojiCounts from "./EmojiCounts";
import { TOP_EMOJI_COUNT } from "../constants/emoji";
import "./EmojiSection.css";

// 선택 창 파일을 받지 못했을 때 안내 (한 번 실패하면 새로고침 전까지 이 안내)
function EmojiPickerError() {
  return (
    <p className="emoji-section-picker-error">
      이모지 목록을 불러오지 못했어요.
      <br />
      새로고침 후 다시 시도해 주세요.
    </p>
  );
}

// 이모지 선택 창은 크기가 커서 "추가"를 처음 누를 때 불러오기
// - 파일을 받지 못하면(네트워크 끊김 · 새 배포로 파일 이름이 바뀜) 앱 전체가 흰 화면이 되지 않게 선택 창 자리에 안내
const EmojiPicker = lazy(() =>
  import("emoji-picker-react").catch(() => ({ default: EmojiPickerError })),
);

// 응원 이모지 (많이 받은 상위 3개 + 나머지는 "+ N.." 칩으로 펼쳐 보기 · 추가 버튼으로 이모지 선택 창)
// - emojis : 많이 받은 순으로 정렬된 전체 이모지 [{ emoji, count }]
// - onAdd : 고른 이모지 보내기
function EmojiSection({ emojis, onAdd }) {
  const {
    isOpen: isMoreOpen,
    toggle: toggleMore,
    ref: moreRef,
    buttonRef: moreButtonRef,
  } = usePopover(); // 나머지 이모지 펼쳐 보기
  const {
    isOpen: isPickerOpen,
    toggle: togglePicker,
    close: closePicker,
    ref: pickerRef,
    buttonRef: pickerButtonRef,
  } = usePopover(); // 이모지 선택 창

  const topEmojis = emojis.slice(0, TOP_EMOJI_COUNT);
  const restEmojis = emojis.slice(TOP_EMOJI_COUNT);

  // 이모지를 고르면 선택 창을 닫고 보내기
  const handleEmojiClick = (emojiData) => {
    closePicker();
    onAdd(emojiData.emoji);
  };

  return (
    <div className="emoji-section">
      {topEmojis.length > 0 && <EmojiCounts emojis={topEmojis} />}

      {restEmojis.length > 0 && (
        <div ref={moreRef}>
          <button
            type="button"
            className="emoji-section-more hit-area"
            ref={moreButtonRef}
            onClick={toggleMore}
            aria-expanded={isMoreOpen}
          >
            <img src="/images/icons/ic_plus_16_white.svg" alt="" width="16" height="16" />
            <span aria-hidden="true">{restEmojis.length}..</span>
            <span className="visually-hidden">응원 이모지 {restEmojis.length}개 더 보기</span>
          </button>
          {isMoreOpen && <EmojiCounts emojis={restEmojis} className="emoji-section-popover" />}
        </div>
      )}

      <div className="emoji-section-add-wrap" ref={pickerRef}>
        <button
          type="button"
          className="emoji-section-add hit-area"
          ref={pickerButtonRef}
          onClick={togglePicker}
          aria-expanded={isPickerOpen}
        >
          <img src="/images/icons/ic_smile.svg" alt="" width="18" height="18" />
          추가
        </button>
        {isPickerOpen && (
          <div className="emoji-section-picker">
            <Suspense fallback={<p className="status-text">불러오는 중...</p>}>
              <EmojiPicker
                onEmojiClick={handleEmojiClick}
                width="100%"
                height="100%"
                autoFocusSearch
              />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmojiSection;
