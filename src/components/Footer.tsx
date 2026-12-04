import { CONTACTS, PROFILE } from '@/data/content';
import CurrentYear from './CurrentYear';
import styles from './Footer.module.css';

export default function Footer() {
    const gh = CONTACTS.find((c) => c.id === 'github');
    const li = CONTACTS.find((c) => c.id === 'linkedin');
    const social = [
        { label: 'GitHub', href: gh?.href ?? null },
        { label: 'LinkedIn', href: li?.href ?? null },
    ];

    return (
        <footer className={styles.footer} data-fx="footer">
            <div className="wrap">
                <div className={styles.inner}>
                    <a className={styles.brand} data-fx="footer-brand" href="#inicio" aria-label={`${PROFILE.name}, voltar ao início`}>
                        <span>
                            <span className={styles.line}>
                                <b className={styles.name} data-fx="footer-name" data-text={PROFILE.name} aria-hidden="true">{PROFILE.name}</b>
                                <span className={styles.caret} aria-hidden="true">_</span>
                            </span>
                            <small aria-hidden="true">{PROFILE.role}</small>
                        </span>
                    </a>
                    <nav className={styles.links} aria-label="Redes e contato">
                        {social.map((s) =>
                            s.href ? (
                                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                                    {s.label}
                                </a>
                            ) : (
                                <a key={s.label} href="#" data-ph aria-disabled="true">
                                    {s.label}
                                </a>
                            ),
                        )}
                        <a href="#contato">Contato</a>
                    </nav>
                </div>
                <p className={styles.copy}>© <CurrentYear /> {PROFILE.name}</p>
            </div>
        </footer>
    );
}