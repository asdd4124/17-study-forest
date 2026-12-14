import { useState } from "react";
import { PASSWORD_MAX_BYTES, PASSWORD_MIN_LENGTH } from "../constants/study";

// 빈 칸 에러 문구 (Figma 「*스터디 이름을 입력해주세요」와 같은 꼴로 칸마다 · 띄어쓰기는 앱 전체와 같이 「입력해 주세요」)
const REQUIRED_MESSAGES = {
  nickname: "*닉네임을 입력해 주세요",
  name: "*스터디 이름을 입력해 주세요",
  intro: "*소개 멘트를 작성해 주세요",
  password: "*비밀번호를 입력해 주세요",
  passwordConfirm: "*비밀번호를 다시 한 번 입력해 주세요",
};

// 닉네임 · 이름 · 소개 : 공백만 입력해도 빈 칸
function getRequiredError(values, name) {
  return values[name].trim() ? "" : REQUIRED_MESSAGES[name];
}

// 비밀번호: 빈 값 · 최소 길이 · 최대 바이트 (조건이 여러 개라 함수로 분리)
// - 최대 바이트 : 서버와 같은 UTF-8 72바이트 (30자 안이어도 한글이 24자를 넘으면 서버가 400 → 제출하기 전에 이 칸 아래에)
function getPasswordError(password) {
  if (!password) return REQUIRED_MESSAGES.password;
  if (password.length < PASSWORD_MIN_LENGTH)
    return `*비밀번호는 ${PASSWORD_MIN_LENGTH}자 이상 입력해 주세요`;
  if (new TextEncoder().encode(password).length > PASSWORD_MAX_BYTES)
    return `*비밀번호가 너무 길어요. 한글은 ${PASSWORD_MAX_BYTES / 3}자까지 입력할 수 있어요`;
  return "";
}

// 비밀번호 확인: 빈 값 · 비밀번호와 다름 (Figma 「*비밀번호가 일치하지 않습니다」)
function getPasswordConfirmError({ password, passwordConfirm }) {
  if (!passwordConfirm) return REQUIRED_MESSAGES.passwordConfirm;
  if (passwordConfirm !== password) return "*비밀번호가 일치하지 않습니다";
  return "";
}

// 입력값 → 입력칸별 에러 문구 (통과하면 "", 키 순서 = 화면의 입력칸 순서)
// - hasPassword : 비밀번호 칸이 있는 폼인지 (만들기 O · 수정 X)
function getErrors(values, hasPassword) {
  const errors = {
    nickname: getRequiredError(values, "nickname"),
    name: getRequiredError(values, "name"),
    intro: getRequiredError(values, "intro"),
  };
  if (!hasPassword) return errors;

  return {
    ...errors,
    password: getPasswordError(values.password),
    passwordConfirm: getPasswordConfirmError(values),
  };
}

// 스터디 만들기 · 수정 입력값 유효성 검사 (그릴 때마다 현재 값으로 다시 계산)
function useStudyFormValidation(values, hasPassword) {
  const [touched, setTouched] = useState({}); // 한 번이라도 벗어난 입력칸
  const errors = getErrors(values, hasPassword);

  // 입력칸을 벗어나면(blur) 그 칸의 name을 touched에 기록
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // 제출 버튼을 누르면 모든 칸의 에러 보여 주기 (빈 칸을 건너뛰고 제출한 경우)
  const touchAll = () => {
    setTouched(Object.fromEntries(Object.keys(errors).map((name) => [name, true])));
  };

  // 벗어난 적 있는 입력칸만 에러 문구 돌려주기 (처음부터 빨간색이 뜨지 않게)
  const getError = (name) => (touched[name] ? errors[name] : "");

  // 에러가 있는 첫 입력칸 (없으면 undefined)
  const firstErrorName = Object.keys(errors).find((name) => errors[name]);

  return { getError, handleBlur, touchAll, firstErrorName };
}

export default useStudyFormValidation;
