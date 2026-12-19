import { DOCS, type DocKey } from '../content/legal';

export function Legal({ doc }: { doc: DocKey }) {
  const d = DOCS[doc];
  return (
    <article className="section doc">
      <h1>{d.title}</h1>
      <p className="muted">시행일: {d.effective} · 초안입니다. 출시 전 법무 검토가 필요해요.</p>
      {d.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
