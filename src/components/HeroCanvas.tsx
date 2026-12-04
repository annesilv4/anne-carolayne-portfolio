'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'motion';

/** Cena 3D do hero (Three.js carregado sob demanda). É decorativa: fica fora da árvore de acessibilidade. */
export default function HeroCanvas() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let cancelled = false;
        let scene: { dispose: () => void } | null = null;
        (async () => {
            const canvas = ref.current;
            if (!canvas) return;
            const { init } = await import('@/lib/hero-scene');
            if (cancelled) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            try {
                scene = init(canvas, {
                    animate: reduce ? null : (from, to, o) => animate(from, to, o),
                    reduce,
                    pointerArea: canvas.closest<HTMLElement>('#inicio'),
                });
            } catch {
                canvas.parentElement?.classList.add('no-gl');
            }
        })();
        return () => {
            cancelled = true;
            scene?.dispose();
        };
    }, []);

    return <canvas id="heroCanvas" ref={ref} aria-hidden="true" />;
}
