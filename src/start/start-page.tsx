import { useEffect, useRef, useState } from 'react';

import { ThemeScope } from './rn';
import { SLIDES } from './slides';
import './start.css';

const SWIPE = 40;

function readIndex() {
  const n = Number(window.location.hash.slice(1));
  return Number.isInteger(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0;
}

export function StartPage() {
  const [index, setIndex] = useState(readIndex);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const go = (d: number) => setIndex((i) => Math.min(SLIDES.length - 1, Math.max(0, i + d)));

  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    const prevTitle = document.title;
    document.title = '엄마왔다 디자인';
    const html = document.documentElement.style;
    const prevOverscroll = html.overscrollBehavior;
    html.overscrollBehavior = 'none';
    return () => {
      robots.remove();
      document.title = prevTitle;
      html.overscrollBehavior = prevOverscroll;
    };
  }, []);

  useEffect(() => {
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
      aria-label={slide.title}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = { x: t.clientX, y: t.clientY };
        swiped.current = false;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) {
          swiped.current = true;
          go(dx < 0 ? 1 : -1);
        }
      }}
      onClick={(e) => {
        if (swiped.current) {
          swiped.current = false;
          return;
        }
        go(e.clientX > window.innerWidth / 2 ? 1 : -1);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        height: '100dvh',
        display: 'flex',
        overflow: 'hidden',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTapHighlightColor: 'transparent',
        touchAction: 'pan-y',
      }}>
      <ThemeScope key={slide.id} className="h-full w-full">
        {slide.render()}
      </ThemeScope>
    </div>
  );
}
