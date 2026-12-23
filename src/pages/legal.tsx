import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { DOCS, type DocKey } from '../content/legal';

const TABS: { key: DocKey; to: string; label: string }[] = [
  { key: 'terms', to: '/terms', label: '이용약관' },
  { key: 'privacy', to: '/privacy', label: '개인정보처리방침' },
  { key: 'ai', to: '/ai-notice', label: 'AI 안내' },
  { key: 'support', to: '/support', label: '고객 지원' },
  { key: 'delete', to: '/delete-account', label: '계정 삭제' },
];

const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+)/;
const LABEL = /^([^:.]{1,24}):\s(.+)$/;
const STEP = /^(\d+)\.\s(.+)$/;
const TAG = /^\[([^\]]{1,30})\]\s(.+)$/;

/** 문장 안의 이메일 주소를 메일 링크로 바꾼다. */
function linkify(text: string): ReactNode {
  return text.split(EMAIL).map((part, i) =>
    i % 2 ? (
      <a key={i} className="mail" href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** '[항목] 설명'은 항목을 태그로, '항목: 설명'은 항목을 굵게 보여 준다. */
function Line({ text }: { text: string }) {
  const tag = TAG.exec(text);
  if (tag)
    return (
      <>
        <span className="tag">{tag[1]}</span>
        {linkify(tag[2])}
      </>
    );
  const m = LABEL.exec(text);
  if (!m) return <>{linkify(text)}</>;
  return (
    <>
      <strong>{m[1]}</strong> {linkify(m[2])}
    </>
  );
}

/** 본문 줄을 문단·글머리표·단계로 묶어 보여 준다. */
function Body({ lines }: { lines: string[] }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    if (line.startsWith('· ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith('· ')) items.push(lines[i++].slice(2));
      out.push(
        <ul key={i} className="dots">
          {items.map((t) => (
            <li key={t}>
              <Line text={t} />
            </li>
          ))}
        </ul>,
      );
    } else if (STEP.test(line)) {
      const items: string[] = [];
      while (i < lines.length && STEP.test(lines[i])) items.push(STEP.exec(lines[i++])![2]);
      out.push(
        <ol key={i} className="steps">
          {items.map((t, n) => (
            <li key={t}>
              <span className="step-no">{n + 1}</span>
              <span>{linkify(t)}</span>
            </li>
          ))}
        </ol>,
      );
    } else {
      out.push(
        <p key={i}>
          <Line text={line} />
        </p>,
      );
      i++;
    }
  }
  return <>{out}</>;
}

function Faq({ lines }: { lines: string[] }) {
  return (
    <div className="faq">
      {lines.map((line) => {
        const m = LABEL.exec(line);
        return (
          <details key={line}>
            <summary>{m ? m[1] : line}</summary>
            {m && <p>{linkify(m[2])}</p>}
          </details>
        );
      })}
    </div>
  );
}

const sectionId = (i: number) => `s${i + 1}`;

/** 화면에 들어온 섹션을 목차에 표시한다. */
function useActiveSection(count: number) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = Array.from({ length: count }, (_, i) => document.getElementById(sectionId(i)));
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(els.indexOf(hit.target as HTMLElement));
      },
      { rootMargin: '-90px 0px -60% 0px' },
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  return active;
}

export function Legal({ doc }: { doc: DocKey }) {
  const d = DOCS[doc];
  const numbered = d.sections.every((s) => /^\d+\.\s/.test(s.heading));
  const withToc = d.sections.length > 4;
  const active = useActiveSection(d.sections.length);

  useEffect(() => {
    document.title = `${d.title} | 엄마왔다`;
  }, [d.title]);

  return (
    <div className="legal">
      <section className="legal-hero">
        <div className="wrap hero-row">
          <div>
            <p className="eyebrow">엄마왔다 안내</p>
            <h1>{d.title}</h1>
            <p className="lead">{d.summary}</p>
            <span className="chip">시행일 {d.effective}</span>
          </div>
          <img className="hero-mom" src="/mascot.png" alt="" />
        </div>
      </section>

      <nav className="doc-tabs" aria-label="안내 문서">
        <div className="wrap">
          {TABS.map((t) => (
            <NavLink key={t.key} to={t.to} className={({ isActive }) => (isActive ? 'on' : undefined)}>
              {t.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className={`wrap legal-body${withToc ? ' has-toc' : ''}`}>
        {withToc && (
          <aside className="toc">
            <p>목차</p>
            {d.sections.map((s, i) => (
              <a key={s.heading} href={`#${sectionId(i)}`} className={i === active ? 'on' : undefined}>
                {s.heading.replace(/^\d+\.\s*/, '')}
              </a>
            ))}
          </aside>
        )}

        <div className="sections">
          {d.sections.map((s, i) => (
            <section key={s.heading} id={sectionId(i)} className={`card${s.kind === 'alert' ? ' alert' : ''}`}>
              <h2>
                {numbered && <span className="no">{i + 1}</span>}
                {s.kind === 'alert' && <span className="warn" aria-hidden>!</span>}
                {numbered ? s.heading.replace(/^\d+\.\s*/, '') : s.heading}
              </h2>
              {s.kind === 'faq' ? <Faq lines={s.body} /> : <Body lines={s.body} />}
            </section>
          ))}

          {doc !== 'support' && (
            <aside className="help">
              <div>
                <strong>더 궁금한 점이 있나요?</strong>
                <p>
                  <a className="mail" href="mailto:teamcklob@gmail.com">
                    teamcklob@gmail.com
                  </a>
                  으로 알려 주시면 영업일 기준 3일 안에 답해 드려요.
                </p>
              </div>
              <Link className="btn" to="/support">
                고객 지원 보기
              </Link>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
