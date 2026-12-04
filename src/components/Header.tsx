'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { animate } from 'motion';
import { NAV, PROFILE } from '@/data/content';
import { useActiveSection } from '@/lib/useActiveSection';
import styles from './Header.module.css';

export default function Header() {
  const { active } = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstMove = useRef(true);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const contactInNav = NAV.some((n) => (n.id as string) === 'contato');
  const inContact = active === 'contato';

  const moveInd = useCallback(
    (instant: boolean) => {
      const nav = navRef.current;
      const ind = indRef.current;
      if (!nav || !ind) return;
      const idx = NAV.findIndex((n) => n.id === active);
      const a = nav.querySelectorAll('a')[idx] as HTMLElement | undefined;
      ind.style.opacity = a ? '' : '0'; // seção ativa fora do menu (ex.: Contato): sem sublinhado
      if (!a || !a.offsetWidth) return;
      const left = a.offsetLeft + 14;
      const w = a.offsetWidth - 28;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (instant || reduce) {
        ind.style.transform = `translateX(${left}px)`;
        ind.style.width = `${w}px`;
      } else {
        animate(ind, { x: left, width: w }, { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] });
      }
    },
    [active],
  );

  // indicador do link ativo
  useEffect(() => {
    moveInd(firstMove.current);
    firstMove.current = false;
  }, [moveInd]);

  // resize, fontes carregadas e Esc
  useEffect(() => {
    const onResize = () => {
      moveInd(true);
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen((open) => {
        if (open) burgerRef.current?.focus(); // devolve o foco ao botão que abriu o menu
        return false;
      });
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    document.fonts?.ready.then(onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
    };
  }, [moveInd]);

  // menu aberto: trava a rolagem da página e leva o foco ao primeiro item
  useEffect(() => {
    const root = document.documentElement;
    if (!menuOpen) return;
    root.classList.add('menu-open');
    const first = panelRef.current?.querySelector<HTMLElement>('a');
    first?.focus({ preventScroll: true });
    return () => root.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <header className={styles.header} data-menu={menuOpen ? 'true' : 'false'}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.brand} data-fx="brand" href="#inicio" aria-label={`${PROFILE.name}, ir para o início`}>
          <span className={styles.brandText} data-fx="brand-name" data-text={PROFILE.name} aria-hidden="true">{PROFILE.name}</span>
          <span className={styles.brandCaret} aria-hidden="true">_</span>
        </a>
        <nav className={styles.nav} aria-label="Principal" ref={navRef}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'page' : undefined} onClick={closeMenu}>
              {n.label}
            </a>
          ))}
          <span className={styles.navIndicator} id="navInd" ref={indRef} aria-hidden="true" />
        </nav>
        <a className={styles.cta} href="#contato" aria-current={inContact ? 'page' : undefined}>
          Vamos conversar<span aria-hidden="true">↗</span>
        </a>
        <button
          ref={burgerRef}
          className={styles.burger}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mpanel"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
      </div>
      <div className={styles.progress} id="progress" aria-hidden="true" />
      <div className={styles.backdrop} aria-hidden="true" onClick={closeMenu} />
      <nav className={styles.panel} id="mpanel" aria-label="Menu móvel" ref={panelRef}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'page' : undefined} onClick={closeMenu}>
            {n.label}
          </a>
        ))}
        {contactInNav ? null : (
          <a
            className={styles.panelCta}
            href="#contato"
            style={{ '--i': NAV.length } as CSSProperties}
            aria-current={inContact ? 'page' : undefined}
            onClick={closeMenu}
          >
            Vamos conversar<span aria-hidden="true">↗</span>
          </a>
        )}
      </nav>
    </header>
  );
}