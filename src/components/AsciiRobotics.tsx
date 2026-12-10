import { useEffect, useRef } from 'react';
import still from '../art/ascii-yam-still.json';
import animationUrl from '../art/ascii-yam-frames.json?url';
import './AsciiRobotics.css';

type Drawing = { mono: string; objects: string };

export function AsciiRobotics() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const drawings = Array.from(element.querySelectorAll('.ascii-robotics__view')).map(view => ({
      element: view,
      mono: view.querySelector('.ascii-robotics__mono')!,
      objects: view.querySelector('.ascii-robotics__objects')!,
    }));
    const visible = new Set<Element>();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData: boolean } }).connection;
    const request = new AbortController();
    let frames: Drawing[][] | undefined;
    let loading = false;
    let disposed = false;
    let timer = 0;
    let elapsed = 0;
    let lastTick = 0;

    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
      lastTick = 0;
    };

    const tick = () => {
      if (!frames || disposed) return;
      const now = performance.now();
      if (lastTick) elapsed += now - lastTick;
      lastTick = now;
      const index = Math.floor(elapsed * still.fps / 1000) % still.count;
      drawings.forEach((drawing, view) => {
        if (visible.has(drawing.element)) {
          drawing.mono.textContent = frames![view][index].mono;
          drawing.objects.textContent = frames![view][index].objects;
        }
      });
      timer = window.setTimeout(tick, 1000 / still.fps);
    };

    const sync = () => {
      stop();
      if (disposed || !visible.size || document.hidden || reducedMotion.matches || connection?.saveData) return;
      if (frames) {
        tick();
      } else if (!loading) {
        loading = true;
        fetch(animationUrl, { signal: request.signal }).then(response => {
          if (!response.ok) throw new Error('Animation unavailable');
          return response.json() as Promise<{ wide: Drawing[]; compact: Drawing[] }>;
        }).then(data => {
          if (disposed) return;
          frames = [data.wide, data.compact];
          sync();
        }).catch(() => {
          // The server-rendered drawing remains when optional motion cannot load.
        });
      }
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRect.width > 0) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      sync();
    });
    drawings.forEach(drawing => observer.observe(drawing.element));
    reducedMotion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
      disposed = true;
      request.abort();
      stop();
      observer.disconnect();
      reducedMotion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div ref={container} className="ascii-robotics" aria-hidden="true">
      <div className="ascii-robotics__view ascii-robotics__wide">
        <pre className="ascii-robotics__mono">{still.wide.mono}</pre>
        <pre className="ascii-robotics__objects">{still.wide.objects}</pre>
      </div>
      <div className="ascii-robotics__view ascii-robotics__compact">
        <pre className="ascii-robotics__mono">{still.compact.mono}</pre>
        <pre className="ascii-robotics__objects">{still.compact.objects}</pre>
      </div>
    </div>
  );
}
