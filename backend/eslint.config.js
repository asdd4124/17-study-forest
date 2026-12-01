import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

// ESLint 설정 (flat config)
// - recommended : 기본 추천 규칙, prettier : 포맷 규칙은 끄고 prettier에 맡김
export default [
  { ignores: ["generated/", "node_modules/"] },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "module",
      globals: globals.node,
    },
    rules: {
      // Express 핸들러는 인자 위치가 정해져 있으므로 사용하지 않는 req, res, next 허용
      "no-unused-vars": ["error", { argsIgnorePattern: "^(req|res|next)$" }],
    },
  },
  prettier,
];
