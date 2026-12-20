const FEATURES = [
  { title: '오늘 할 일', desc: '집안일 루틴과 일정을 모아서, 오늘 해야 할 일만 먼저 보여줘요.' },
  {
    title: '장보기·요리',
    desc: '냉장고에 있는 재료로 만들 수 있는 요리를 추천하고, 부족한 재료는 장보기 목록에 담아요.',
  },
  {
    title: '엄빠 AI',
    desc: '빨래, 청소, 요리처럼 막히는 순간에 물어보면 차근차근 알려줘요. 전화처럼 말로도 물어볼 수 있어요.',
  },
  {
    title: '가족 연결',
    desc: '부모님이나 가까운 사람을 초대해 레시피와 생활 팁을 주고받아요. 연결은 선택이에요.',
  },
  {
    title: '부모님 목소리',
    desc: '부모님이 직접 동의하고 등록한 목소리로만 답변을 들려줘요. 언제든 삭제할 수 있어요.',
  },
  { title: '생활 가이드', desc: '세탁, 청소, 쓰레기 배출 같은 생활 지식을 한곳에 모았어요.' },
];

export function Home() {
  return (
    <>
      <section className="hero">
        <img src="/mascot.png" alt="엄마왔다 캐릭터" width={160} height={160} />
        <h1>
          혼자 살아도,
          <br />
          모든 것을 혼자 감당할 필요는 없으니까
        </h1>
        <p className="muted">독립생활의 일상을 챙겨 주는 AI 생활 도우미, 엄마왔다예요.</p>
        <div className="actions">
          {/* TODO(출시 전): 스토어 URL이 나오면 교체 */}
          <span className="btn disabled">App Store 출시 준비 중</span>
          <span className="btn disabled">Google Play 출시 준비 중</span>
        </div>
      </section>

      <section className="section">
        <h2>이런 걸 도와줘요</h2>
        <ul className="cards">
          {FEATURES.map((f) => (
            <li key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>알아 두세요</h2>
        <p className="muted">
          엄빠 AI는 AI예요. 실제 부모님을 대신하지 않고, 틀릴 수 있어요. 건강·응급 상황은 119나 전문
          기관에 먼저 연락해 주세요.
        </p>
      </section>
    </>
  );
}
