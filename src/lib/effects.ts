import { animate, hover, press, scroll, stagger } from 'motion';

type Ease = [number, number, number, number];
type Stop = () => void;

/**
 * Animações de entrada, rolagem e microinterações da página.
 * Chame dentro de um useEffect e use o retorno como cleanup (seguro no StrictMode).
 *
 * Regras do projeto:
 * - nenhum efeito da página acompanha o ponteiro (sem cursor customizado ou rastros);
 *   a única exceção é a inclinação da cena 3D do hero, feita dentro de hero-scene.ts;
 * - cada revelação toca uma única vez, na primeira vez que o elemento aparece;
 * - com "reduzir movimento" ligado, tudo fica estático.
 *
 * Os estilos vêm de CSS Modules (nomes de classe gerados), então os elementos são encontrados por
 * atributos `data-fx` ou pelas classes globais de animação (.m-in, .rv, .ln).
 */
export function initEffects(): () => void {
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stops: Stop[] = []; // tudo que precisa ser desfeito
  const on = (target: EventTarget, type: string, fn: EventListener, opts?: boolean | AddEventListenerOptions) => {
    target.addEventListener(type, fn, opts);
    stops.push(() => target.removeEventListener(type, fn, opts));
  };

  /* ------------------------------------------------------------------
   * 1) Barra de rolagem: acende enquanto a página rola e apaga quando para.
   *    O CSS lê --sb / --sbf (o Chrome só repinta a barra quando uma variável muda).
   *    As variáveis são escritas só no início e no fim da rolagem, não a cada evento.
   * ------------------------------------------------------------------ */
  const root = document.documentElement;
  let scrollingTimer = 0;
  let lit = false;
  const flagScrolling = () => {
    if (!lit) {
      lit = true;
      root.style.setProperty('--sb', '#8B5CF6');
      root.style.setProperty('--sbf', '#8B5CF6');
    }
    window.clearTimeout(scrollingTimer);
    scrollingTimer = window.setTimeout(() => {
      lit = false;
      root.style.removeProperty('--sb');
      root.style.removeProperty('--sbf');
    }, 900);
  };
  on(window, 'scroll', flagScrolling, { passive: true });
  stops.push(() => {
    window.clearTimeout(scrollingTimer);
    root.style.removeProperty('--sb');
    root.style.removeProperty('--sbf');
  });

  /* ------------------------------------------------------------------
   * 2) Links âncora (#secao). Placeholders (data-ph) nunca navegam.
   *    Sem reduce, a rolagem é animada e pode ser interrompida pelo usuário.
   * ------------------------------------------------------------------ */
  const se = (document.scrollingElement || document.documentElement) as HTMLElement;
  let scrollAnim: { stop: () => void } | null = null;
  const stopScroll = () => {
    if (scrollAnim) {
      try {
        scrollAnim.stop();
      } catch {
        /* nada */
      }
      scrollAnim = null;
      se.style.scrollBehavior = '';
    }
  };
  const onClick = (ev: Event) => {
    const a = (ev.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    if (a.hasAttribute('data-ph')) {
      ev.preventDefault();
      return;
    }
    const id = a.getAttribute('href')?.slice(1);
    const t = id ? document.getElementById(id) : null;
    if (!t) return;
    // o foco acompanha a navegação (teclado e leitores de tela continuam a partir da seção)
    const focusTarget = () => {
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
    };
    if (reduce) {
      requestAnimationFrame(focusTarget); // o navegador rola sozinho (há scroll-margin-top no CSS)
      return;
    }
    ev.preventDefault();
    stopScroll();
    const from = se.scrollTop;
    const to = Math.max(0, t.getBoundingClientRect().top + from - (id === 'inicio' ? 0 : 68));
    se.style.scrollBehavior = 'auto';
    history.replaceState(null, '', `#${id}`);
    scrollAnim = animate(from, to, {
      duration: Math.min(1.2, 0.5 + Math.abs(to - from) / 3600),
      ease: [0.65, 0, 0.35, 1] as Ease,
      onUpdate: (v: number) => se.scrollTo(0, v),
      onComplete: () => {
        scrollAnim = null;
        se.style.scrollBehavior = '';
        focusTarget();
      },
    });
  };
  on(document, 'click', onClick);
  (['wheel', 'touchstart', 'keydown'] as const).forEach((t) => on(window, t, stopScroll, { passive: true }));
  stops.push(stopScroll);

  // Com "reduzir movimento" ligado: o resto fica estático.
  if (reduce) return () => stops.reverse().forEach((s) => s());

  /* ------------------------------------------------------------------
   * 3) Entradas (Motion)
   * ------------------------------------------------------------------ */
  const ease: Ease = [0.2, 0.7, 0.2, 1];
  const touched = new Set<HTMLElement>(); // elementos cujo estilo inline precisamos restaurar
  const hide = (e: HTMLElement, prop: 'opacity' | 'transform', value: string) => {
    e.style[prop] = value;
    touched.add(e);
  };
  const clear = (e: HTMLElement) => {
    e.style.transform = '';
    e.style.opacity = '';
  };
  const after = (a: { finished: Promise<unknown> }, fn: () => void) => {
    try {
      a.finished.then(fn, fn);
    } catch {
      setTimeout(fn, 1500);
    }
  };
  const track = <T extends { stop: () => void }>(a: T): T => {
    stops.push(() => {
      try {
        a.stop();
      } catch {
        /* nada */
      }
    });
    return a;
  };

  // Entrada do hero (só ao carregar)
  const heroEls = $$('.m-in');
  heroEls.forEach((e) => hide(e, 'opacity', '0'));
  const heroIn = track(
    animate(heroEls, { opacity: [0, 1], y: [20, 0] }, { duration: 0.8, delay: stagger(0.08, { startDelay: 0.35 }), ease }),
  );
  after(heroIn, () => heroEls.forEach(clear));

  // Nome (cabeçalho e rodapé): efeito "decodificar". As letras passam por símbolos de código
  // ({ } < / > 0 1 ...) e se resolvem da esquerda para a direita até o nome real.
  // O texto embaralhado fica com aria-hidden; o nome acessível vem do aria-label do link.
  const CODE = '01{}</>[]()=+*#;$_';
  const makeDecoder = (el: HTMLElement | null) => {
    let anim: { stop: () => void } | null = null;
    const restore = () => {
      if (!el) return;
      el.textContent = el.dataset.text ?? el.textContent ?? '';
      el.style.width = '';
      el.style.overflow = '';
    };
    stops.push(restore);
    return (duration = 1.1, delay = 0.15) => {
      if (!el) return;
      const final = el.dataset.text ?? el.textContent ?? '';
      try {
        anim?.stop();
      } catch {
        /* nada */
      }
      // trava a largura do nome real: os símbolos têm larguras diferentes e não podem empurrar o resto
      el.textContent = final;
      el.style.width = '';
      el.style.width = `${el.getBoundingClientRect().width}px`;
      el.style.overflow = 'hidden';
      const n = final.length;
      let lastTick = -1;
      anim = track(
        animate(0, 1, {
          duration,
          delay,
          ease: 'linear',
          onUpdate: (p: number) => {
            const tick = Math.floor(p * duration * 22); // troca os símbolos ~22x por segundo
            if (tick === lastTick) return;
            lastTick = tick;
            const fixed = Math.floor(p * (n + 4)) - 2; // quantas letras já estão certas
            el.textContent = final
              .split('')
              .map((c, i) => (c === ' ' || i < fixed ? c : CODE[Math.floor(Math.random() * CODE.length)]))
              .join('');
          },
          onComplete: restore,
        }),
      );
    };
  };
  const brandDecode = makeDecoder(document.querySelector<HTMLElement>('[data-fx="brand-name"]'));
  const footDecode = makeDecoder(document.querySelector<HTMLElement>('[data-fx="footer-name"]'));
  // espera a fonte do nome carregar: a largura travada precisa ser a da fonte final
  let alive = true;
  stops.push(() => (alive = false));
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    if (alive) brandDecode();
  });

  // Revelação única: toca na primeira vez que o elemento entra na tela e depois para de observar.
  const reveal = (el: Element, amount: number, play: () => void) => {
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        const big = e.intersectionRect.height >= window.innerHeight * 0.45; // elementos mais altos que a tela
        if (e.isIntersecting && (e.intersectionRatio >= amount || big)) {
          io.disconnect();
          play();
        }
      },
      { threshold: [0, amount, 0.5, 1] },
    );
    io.observe(el);
    stops.push(() => io.disconnect());
  };

  // Títulos em linhas mascaradas
  $$('h1,h2').forEach((h) => {
    const sp = Array.from(h.querySelectorAll<HTMLElement>('.ln>span'));
    if (!sp.length) return;
    sp.forEach((s) => hide(s, 'transform', 'translateY(110%)'));
    const play = () => {
      const a = track(
        animate(
          sp,
          { transform: ['translateY(110%)', 'translateY(0%)'] },
          { duration: 0.9, delay: stagger(0.1, { startDelay: h.closest('#inicio') ? 0.15 : 0 }), ease },
        ),
      );
      after(a, () => sp.forEach((s) => (s.style.transform = '')));
    };
    if (h.closest('#inicio')) play();
    else reveal(h, 0.4, play);
  });

  // Linha de abertura de cada seção (o CSS lê data-line: "pre" = recolhida, "in" = desenhada)
  const secs = $$('[data-fx="section"]');
  secs.forEach((sc) => {
    sc.dataset.line = 'pre';
    reveal(sc, 0.05, () => (sc.dataset.line = 'in'));
  });
  stops.push(() => secs.forEach((sc) => sc.removeAttribute('data-line')));

  // Revelações .rv (elementos vizinhos que entram juntos ganham um pequeno atraso escalonado)
  $$('.rv').forEach((el) => {
    hide(el, 'opacity', '0');
    const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('rv')) : [];
    const delay = Math.max(0, siblings.indexOf(el)) * 0.08;
    reveal(el, 0.12, () => {
      const a = track(animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, delay, ease }));
      after(a, () => clear(el));
    });
  });

  // Nome no rodapé: decodifica na primeira vez que o rodapé aparece
  const foot = document.querySelector('[data-fx="footer"]');
  if (foot) reveal(foot, 0.3, () => footDecode(1.1, 0.1));

  /* ------------------------------------------------------------------
   * 4) Ligados à rolagem: parallax discreto do visual 3D e barra de progresso
   * ------------------------------------------------------------------ */
  const linked = (el: Element, keyframes: Record<string, number[]>, opts: Parameters<typeof scroll>[1]) => {
    const a = track(animate(el, keyframes, { ease: 'linear' }));
    stops.push(scroll(a, opts));
    touched.add(el as HTMLElement);
  };
  const hero = document.getElementById('inicio');
  const vis = hero?.querySelector('[data-fx="hero-visual"]');
  if (hero && vis) linked(vis, { y: [0, -48] }, { target: hero, offset: ['start start', 'end start'] });
  const bar = document.getElementById('progress');
  if (bar) linked(bar, { scaleX: [0, 1] }, undefined);

  /* ------------------------------------------------------------------
   * 5) Microinterações (só em dispositivos com hover real)
   * ------------------------------------------------------------------ */
  const to = (el: Element, v: Record<string, number>, d: number) => animate(el, v, { duration: d });
  stops.push(
    hover('[data-fx="brand"]', () => {
      brandDecode(0.6, 0);
    }),
    hover('[data-fx="footer-brand"]', () => {
      footDecode(0.6, 0);
    }),
    press('[data-fx="press"]', (el) => {
      to(el, { scale: 0.97 }, 0.1);
      return () => to(el, { scale: 1 }, 0.2);
    }),
  );

  /* ------------------------------------------------------------------
   * Cleanup: para tudo e devolve os elementos ao estado original.
   * ------------------------------------------------------------------ */
  return () => {
    stops.reverse().forEach((s) => {
      try {
        s();
      } catch {
        /* nada */
      }
    });
    touched.forEach((e) => {
      e.style.opacity = '';
      e.style.transform = '';
    });
  };
}
