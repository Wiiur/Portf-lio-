import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Orquestra toda a animação da página a partir de atributos data-*:
 *  - [data-hero-line]   linhas do título do hero (reveal com máscara)
 *  - [data-hero-fade]   itens do hero em sequência
 *  - [data-signal-path] traço SVG "sinal de fibra" desenhado na entrada
 *  - [data-reveal]      blocos revelados ao entrar na tela (ScrollTrigger)
 *  - [data-reveal-group] filhos revelados em stagger ao entrar na tela
 *  - [data-marquee]     trilha infinita de habilidades
 *  - [data-progress]    barra de progresso de leitura
 *  - [data-wave-bar]    barras do Voice Lab (mock do projeto em destaque)
 * Tudo dentro de gsap.matchMedia: com prefers-reduced-motion, nada se move
 * e o conteúdo permanece visível (nenhum estado inicial vem do CSS).
 */
export default function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // --- Hero: uma única sequência orquestrada ---
        const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
        hero
          .from('[data-hero-line]', { yPercent: 115, duration: 0.9, stagger: 0.12 })
          .from('[data-hero-fade]', { autoAlpha: 0, y: 22, duration: 0.7, stagger: 0.09 }, '-=0.55')
          .from('[data-hero-photo]', { autoAlpha: 0, y: 34, scale: 0.985, duration: 0.9 }, '-=0.7');

        const path = root.querySelector('[data-signal-path]');
        if (path) {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length },
            { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', delay: 0.35 }
          );
          gsap.from('[data-signal-node]', {
            scale: 0, transformOrigin: 'center', duration: 0.4,
            stagger: 0.28, delay: 0.7, ease: 'back.out(2.2)',
          });
        }

        // --- Progresso de leitura ---
        gsap.fromTo('[data-progress]', { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
        });

        // --- Reveals de seção (contidos: título e blocos, não cada card) ---
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0, y: 28, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });
        gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0, y: 24, duration: 0.65, ease: 'power3.out', stagger: 0.08,
            scrollTrigger: { trigger: group, start: 'top 84%', once: true },
          });
        });

        // --- Linha que cresce sob os títulos de seção ---
        gsap.utils.toArray('[data-rule]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        // --- Parallax leve no mock do projeto em destaque ---
        gsap.to('[data-featured-mock]', {
          y: -18, ease: 'none',
          scrollTrigger: { trigger: '[data-featured]', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });

        // --- Voice Lab: barras respirando ---
        gsap.to('[data-wave-bar]', {
          scaleY: () => gsap.utils.random(0.35, 1),
          transformOrigin: 'center',
          duration: 0.55, ease: 'sine.inOut', repeat: -1, yoyo: true,
          stagger: { each: 0.07, from: 'center' },
          scrollTrigger: { trigger: '[data-featured]', start: 'top 90%', end: 'bottom top', toggleActions: 'play pause resume pause' },
        });

        // --- Marquee de habilidades ---
        const track = root.querySelector('[data-marquee]');
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
          const wrap = track.parentElement;
          wrap.addEventListener('mouseenter', () => loop.pause());
          wrap.addEventListener('mouseleave', () => loop.play());
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef]);
}
