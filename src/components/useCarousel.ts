import { useEffect, useRef, useState } from 'react';

// Let the browser handle touch, trackpad and keyboard scrolling. Read the
// actual card positions so the dots still match after a breakpoint change.
export function useCarousel(count: number, enabled = true) {
  const track = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el || !enabled || !el.firstElementChild) return;
    const measure = () => {
      const first = el.children[0] as HTMLElement;
      const second = el.children[1] as HTMLElement | undefined;
      const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
      if (!step) return;
      const last = Math.round((el.scrollWidth - el.clientWidth) / step);
      setMaxIndex(last);
      setCurrentIndex(Math.min(last, Math.max(0, Math.round(el.scrollLeft / step))));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', measure);
    };
  }, [count, enabled]);

  function goTo(index: number) {
    const el = track.current;
    if (!el) return;
    const next = (index + maxIndex + 1) % (maxIndex + 1);
    const card = el.children[next] as HTMLElement;
    if (card) el.scrollTo({ left: card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft });
  }

  return { track, currentIndex, maxIndex, goTo };
}
