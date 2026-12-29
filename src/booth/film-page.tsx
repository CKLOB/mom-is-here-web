import './booth.css';
import { useWakeLock } from './use-wake-lock';

export function FilmPage() {
  useWakeLock();
  return (
    <main className="film">
      <video src="/ommawatda-film.mp4" autoPlay loop muted playsInline preload="auto" />
    </main>
  );
}
