import { useEffect } from 'react';
import gsap from 'gsap';

/**
 * Efeito magnético sutil nos elementos [data-magnetic] dentro de `rootRef`.
 * Só em dispositivos com ponteiro fino e sem prefers-reduced-motion.
 */
export default function useMagnetic(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const cleanups = [];
      root.querySelectorAll('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
        const onMove = (event) => {
          const rect = el.getBoundingClientRect();
          xTo((event.clientX - rect.left - rect.width / 2) * 0.22);
          yTo((event.clientY - rect.top - rect.height / 2) * 0.32);
        };
        const onLeave = () => { xTo(0); yTo(0); };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
          gsap.set(el, { clearProps: 'transform' });
        });
      });
      return () => cleanups.forEach((fn) => fn());
    });
    return () => mm.revert();
  }, [rootRef]);
}
