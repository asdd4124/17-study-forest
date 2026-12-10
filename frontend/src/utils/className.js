// 클래스 이름 합치기 (조건이 false · undefined인 클래스는 빼고 공백으로 연결)
export function joinClassNames(...classNames) {
  return classNames.filter(Boolean).join(" ");
}
