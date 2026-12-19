import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="section center">
      <h1>페이지를 찾을 수 없어요</h1>
      <p className="muted">주소가 바뀌었거나 없어진 페이지예요.</p>
      <Link className="btn" to="/">
        처음으로
      </Link>
    </section>
  );
}
