import { useEffect, useRef, useState } from 'react';

import './booth.css';
import { useWakeLock } from './use-wake-lock';

export function FilmPage() {
  useWakeLock();
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [awake, setAwake] = useState(true);

  useEffect(() => {
    let timer = window.setTimeout(() => setAwake(false), 4000);
    const wake = () => {
      setAwake(true);
      clearTimeout(timer);
      timer = window.setTimeout(() => setAwake(false), 4000);
    };
    window.addEventListener('pointermove', wake);
    window.addEventListener('pointerdown', wake);
    window.addEventListener('keydown', wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointermove', wake);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
    };
  }, []);

  const toggleSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    void el.play();
  };

  return (
    <main className={awake ? 'film' : 'film idle'}>
      <video ref={video} src="/ommawatda-film.mp4" autoPlay loop muted playsInline preload="auto" />
      <button type="button" onClick={toggleSound}>
        {muted ? '소리 켜기' : '소리 끄기'}
      </button>
    </main>
  );
}
