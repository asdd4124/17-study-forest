import { useState } from "react";
import useStudyFormValidation from "../hooks/useStudyFormValidation";
import BackgroundPicker from "./BackgroundPicker";
import Button from "./Button";
import Input from "./Input";
import PasswordInput from "./PasswordInput";
import {
  INTRO_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NICKNAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
} from "../constants/study";
import { getErrorMessage } from "../utils/error";
import "./StudyForm.css";

// 스터디 만들기 · 수정 폼 (닉네임 · 이름 · 소개 · 배경 + 만들기만 비밀번호 · 비밀번호 확인)
// - onSubmit : 앞뒤 공백을 지운 입력값을 받아 API 요청 (실패하면 에러를 던짐)
function StudyForm({ title, submitLabel, initialValues, hasPassword = false, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { getError, handleBlur, touchAll, firstErrorName } = useStudyFormValidation(
    values,
    hasPassword,
  );

  // 입력칸의 name과 같은 이름의 값만 바꾸기 (배경 라디오 버튼 포함)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // 에러가 있으면 모든 에러를 보여 주고 첫 번째 에러 칸으로 이동
    if (firstErrorName) {
      touchAll();
      document.getElementById(firstErrorName).focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({
        ...values,
        nickname: values.nickname.trim(),
        name: values.name.trim(),
        intro: values.intro.trim(),
      });
    } catch (err) {
      setSubmitError(getErrorMessage(err, "저장하지 못했어요. 잠시 후 다시 시도해 주세요."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="panel study-form" onSubmit={handleSubmit} noValidate>
      <h1 className="study-form-title">{title}</h1>

      <div className="study-form-fields">
        <Input
          id="nickname"
          name="nickname"
          label="닉네임"
          value={values.nickname}
          onChange={handleChange}
          onBlur={handleBlur}
          error={getError("nickname")}
          maxLength={NICKNAME_MAX_LENGTH}
          placeholder="닉네임을 입력해 주세요"
        />
        <Input
          id="name"
          name="name"
          label="스터디 이름"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={getError("name")}
          maxLength={NAME_MAX_LENGTH}
          placeholder="스터디 이름을 입력해 주세요"
        />
        <Input
          id="intro"
          name="intro"
          label="소개"
          multiline
          value={values.intro}
          onChange={handleChange}
          onBlur={handleBlur}
          error={getError("intro")}
          maxLength={INTRO_MAX_LENGTH}
          placeholder="소개 멘트를 작성해 주세요"
        />
        <BackgroundPicker value={values.background} onChange={handleChange} />

        {hasPassword && (
          <>
            <PasswordInput
              id="password"
              name="password"
              label="비밀번호"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={getError("password")}
              maxLength={PASSWORD_MAX_LENGTH}
              autoComplete="new-password"
              placeholder="비밀번호를 입력해 주세요"
            />
            <PasswordInput
              id="passwordConfirm"
              name="passwordConfirm"
              label="비밀번호 확인"
              value={values.passwordConfirm}
              onChange={handleChange}
              onBlur={handleBlur}
              error={getError("passwordConfirm")}
              maxLength={PASSWORD_MAX_LENGTH}
              autoComplete="new-password"
              placeholder="비밀번호를 다시 한 번 입력해 주세요"
            />
          </>
        )}

        {submitError && (
          <p className="study-form-error" role="alert">
            {submitError}
          </p>
        )}
      </div>

      <Button type="submit" className="study-form-submit" isLoading={isSubmitting}>
        {submitLabel}
      </Button>
    </form>
  );
}

export default StudyForm;
