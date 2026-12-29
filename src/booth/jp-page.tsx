import { useCallback, useEffect, useState, type ReactNode } from 'react';

import './booth.css';
import { useWakeLock } from './use-wake-lock';

const FONT =
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-jp-dynamic-subset.min.css';
const SCENE_MS = 9000;

type Shot = { src: string; alt: string; call?: boolean };
type Scene = { key: string; tone: 'blue' | 'white' | 'sky'; body: ReactNode; shots?: Shot[] };

const SCENES: Scene[] = [
  {
    key: 'intro',
    tone: 'blue',
    body: (
      <>
        <h1>
          一人暮らしでも、
          <br />
          一人じゃない。
        </h1>
        <p>
          「ママが来た」は、毎日の家事や買い物、料理を
          <br />
          お母さんのように支えてくれるAIアプリです。
        </p>
      </>
    ),
  },
  {
    key: 'call',
    tone: 'white',
    body: (
      <>
        <h2>
          困ったら、
          <br />
          <em>AIのお母さん</em>に
          <br />
          電話しよう。
        </h2>
        <p>
          洗濯も、掃除も、料理も。
          <br />
          電話をするように、声で質問できます。
        </p>
      </>
    ),
    shots: [
      { src: '/app/ja/call.webp', alt: 'AIママからの音声通話の画面', call: true },
      { src: '/app/ja/chat.webp', alt: '白い服の黄ばみについて答える画面' },
    ],
  },
  {
    key: 'cook',
    tone: 'sky',
    body: (
      <>
        <h2>
          冷蔵庫を撮ったら、
          <br />
          <em>今日の献立</em>が
          <br />
          決まる。
        </h2>
        <p>
          家にある食材で作れる料理を提案。
          <br />
          足りない食材は買い物リストに追加できます。
        </p>
      </>
    ),
    shots: [
      { src: '/app/ja/cook-photo.webp', alt: '冷蔵庫の写真から材料を探す画面' },
      { src: '/app/ja/cook.webp', alt: 'おすすめ料理の画面' },
    ],
  },
  {
    key: 'today',
    tone: 'white',
    body: (
      <>
        <h2>
          聞かなくても、
          <br />
          <em>今日やること</em>を
          <br />
          先に教えてくれる。
        </h2>
        <p>
          天気や予定、家事をもとに、
          <br />
          忘れやすいことをお知らせします。
        </p>
      </>
    ),
    shots: [{ src: '/app/ja/life.webp', alt: '今日の予定の画面' }],
  },
  {
    key: 'family',
    tone: 'sky',
    body: (
      <>
        <h2>
          本当の家族とも、
          <br />
          <em>つながる</em>。
        </h2>
        <p>
          ご両親に質問を送ったり、
          <br />
          話し方や声、家庭のレシピを取り入れたり。
        </p>
        <small>ご本人の同意がある場合だけ。登録しなくても使えます。</small>
      </>
    ),
    shots: [{ src: '/app/ja/family.webp', alt: '家族とつながる画面' }],
  },
  {
    key: 'outro',
    tone: 'blue',
    body: (
      <>
        <h1>
          AIのお母さんと、
          <br />
          話してみませんか？
        </h1>
        <p>お気軽にスタッフへお声がけください。</p>
      </>
    ),
  },
];

function Phone({ shots }: { shots: Shot[] }) {
  return (
    <div className="jp-phone">
      <div className="jp-screen">
        {shots.map((s) => (
          <div key={s.src} className={s.call ? 'jp-shot call' : 'jp-shot'}>
            <b>9:41</b>
            <img src={s.src} alt={s.alt} />
          </div>
        ))}
        <i />
      </div>
    </div>
  );
}

export function JpPage() {
  useWakeLock();
  const [at, setAt] = useState(0);
  const move = useCallback((by: number) => {
    setAt((n) => (n + by + SCENES.length) % SCENES.length);
  }, []);

  useEffect(() => {
    const lang = document.documentElement.lang;
    const title = document.title;
    document.documentElement.lang = 'ja';
    document.title = 'ママが来た';
    return () => {
      document.documentElement.lang = lang;
      document.title = title;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => move(1), SCENE_MS);
    return () => clearTimeout(timer);
  }, [at, move]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <main className={`jp on-${SCENES[at].tone}`} onClick={() => move(1)}>
      <link rel="stylesheet" href={FONT} precedence="default" />
      <header>
        <img src="/favicon.png" alt="" />
        ママが来た
      </header>
      {SCENES.map((s, i) => (
        <section key={s.key} className={i === at ? 'on' : ''} aria-hidden={i !== at}>
          <div className="jp-copy">{s.body}</div>
          {s.shots ? <Phone shots={s.shots} /> : <img className="jp-mom" src="/mascot.png" alt="" />}
        </section>
      ))}
      <footer aria-hidden>
        {SCENES.map((s, i) => (
          <span key={s.key} className={i === at ? 'on' : ''} />
        ))}
      </footer>
    </main>
  );
}
