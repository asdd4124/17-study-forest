// 응원 이모지 목록에 방금 누른 이모지의 개수 반영 (많이 받은 순, 같으면 먼저 받은 순)
// - 개수는 늘어나기만 하므로 응답이 늦게 도착해도 큰 값을 유지
export function updateEmojiCounts(emojis, added) {
  const isNew = !emojis.some(({ emoji }) => emoji === added.emoji);
  const nextEmojis = isNew
    ? [...emojis, added]
    : emojis.map((item) =>
        item.emoji === added.emoji ? { ...item, count: Math.max(item.count, added.count) } : item,
      );
  return nextEmojis.sort((a, b) => b.count - a.count);
}
