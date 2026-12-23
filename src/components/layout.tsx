import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="header">
        <div className="wrap">
          <a href="/" className="brand">
            <img src="/favicon.png" alt="" width={28} height={28} />
            엄마왔다
          </a>
          <a className="btn sm" href="/#download">
            앱 다운로드
          </a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="wrap">
          <nav>
            <Link to="/terms">이용약관</Link>
            <Link to="/privacy">개인정보처리방침</Link>
            <Link to="/ai-notice">AI 안내</Link>
            <Link to="/support">고객 지원</Link>
            <Link to="/delete-account">계정 삭제</Link>
          </nav>
          <p>
            엄마왔다는 참고용 생활 정보를 제공하며, 의료·법률·결제 판단을 대신하지 않아요. 건강·응급
            상황은 119나 전문 기관에 먼저 연락해 주세요.
          </p>
          <p>© 2026 CKLOB</p>
        </div>
      </footer>
    </>
  );
}
