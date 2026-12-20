import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="header">
        <Link to="/" className="brand">
          <img src="/favicon.png" alt="" width={28} height={28} />
          엄마왔다
        </Link>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <nav>
          <Link to="/terms">이용약관</Link>
          <Link to="/privacy">개인정보처리방침</Link>
          <Link to="/ai-notice">AI 안내</Link>
          <Link to="/support">고객 지원</Link>
          <Link to="/delete-account">계정 삭제</Link>
        </nav>
        <p>
          © 2026 CKLOB. 엄마왔다는 참고용 생활 정보를 제공하며, 의료·법률·결제 판단을 대신하지
          않아요.
        </p>
      </footer>
    </>
  );
}
