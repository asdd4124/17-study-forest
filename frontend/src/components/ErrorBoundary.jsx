import { Component } from "react";
import Button from "./Button";
import LoadErrorText from "./LoadErrorText";
import "../pages/NotFoundPage.css";

// 페이지를 그리다 에러가 나면 하얀 화면 대신 안내 (헤더는 그대로, 404 페이지와 같은 흰 섹션)
// - 12/13 : API가 예상과 다른 응답(HTML 등)을 주면 화면 전체가 하얗게 비었음
// - resetKey : 페이지를 옮기면(주소 이동) 다시 그리기
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <main id="main" className="page page-form">
        <section className="panel not-found" aria-labelledby="error-title">
          <h1 className="not-found-title" id="error-title">
            화면을 불러오지 못했어요
          </h1>
          <p className="not-found-text">
            <LoadErrorText
              message="잠시 후 다시 시도해 주세요."
              onRetry={() => window.location.reload()}
            />
          </p>
          <Button to="/studies" className="not-found-button">
            스터디 목록으로 가기
          </Button>
        </section>
      </main>
    );
  }
}

export default ErrorBoundary;
