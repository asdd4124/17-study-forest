import instance from "./instance";

// 1. 응원 이모지 추가 (POST /studies/{studyId}/emojis, 같은 이모지는 개수 + 1)
export async function addEmoji(studyId, emoji) {
  const response = await instance.post(`/studies/${studyId}/emojis`, { emoji });
  return response.data; // 누른 이모지의 누적 개수 { emoji, count }
}
