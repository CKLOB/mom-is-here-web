import { useEffect, useState } from 'react';

import { ThemeScope } from './rn';
import { SLIDES } from './slides';
import './start.css';

const W = 390;
const H = 844;
const MARGIN = 32;

function readIndex() {
  const n = Number(window.location.hash.slice(1));
  return Number.isInteger(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0;
}

function useScale() {
  const calc = () =>
    Math.min((window.innerHeight - MARGIN * 2) / H, (window.innerWidth - MARGIN * 2) / W);
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const onResize = () => setScale(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return scale;
}

export function StartPage() {
  const [index, setIndex] = useState(readIndex);
  const scale = useScale();

  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    const prevTitle = document.title;
    document.title = '엄마왔다 디자인';
    return () => {
      robots.remove();
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const go = (d: number) => setIndex((i) => Math.min(SLIDES.length - 1, Math.max(0, i + d)));
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) go(1);
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) go(-1);
      else if (e.key === 'Home') setIndex(0);
      else if (e.key === 'End') setIndex(SLIDES.length - 1);
      else if (e.key === 'f') document.documentElement.requestFullscreen?.().catch(() => {});
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`);
  }, [index]);

  const slide = SLIDES[index];

  return (
    <div
      onClick={(e) => {
        const next = e.clientX > window.innerWidth / 2 ? 1 : -1;
        setIndex((i) => Math.min(SLIDES.length - 1, Math.max(0, i + next)));
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0b0d10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        userSelect: 'none',
        cursor: 'default',
      }}>
      <div style={{ width: W * scale, height: H * scale }}>
        <div
          style={{
            width: W,
            height: H,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            borderRadius: 44,
            overflow: 'hidden',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.08)',
          }}>
          <ThemeScope key={slide.id} className="h-full w-full">
            {slide.render()}
          </ThemeScope>
        </div>
      </div>
      <div
        aria-label={slide.title}
        style={{
          position: 'fixed',
          right: 20,
          bottom: 16,
          color: 'rgba(255,255,255,0.35)',
          font: '500 13px/1 system-ui, sans-serif',
          fontVariantNumeric: 'tabular-nums',
        }}>
        {index + 1} / {SLIDES.length}
      </div>
    </div>
  );
}
