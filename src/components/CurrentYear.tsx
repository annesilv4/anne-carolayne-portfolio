'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Ano atual lido só no navegador. O Next 16 não permite `new Date()` durante a pré-renderização,
 * então o servidor entrega o snapshot vazio e o ano aparece na hidratação.
 */
export default function CurrentYear() {
    const year = useSyncExternalStore(
        subscribe,
        () => new Date().getFullYear(),
        () => null,
    );
    return <>{year}</>;
}
