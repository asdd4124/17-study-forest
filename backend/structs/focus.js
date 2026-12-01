import { integer, object, size } from "superstruct";

// 집중 요청 값 검사 (DDL target_minutes CHECK 1~180과 같은 기준)
export const StartFocus = object({
  targetMinutes: size(integer(), 1, 180),
});
