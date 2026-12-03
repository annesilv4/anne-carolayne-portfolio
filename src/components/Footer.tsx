import { CONTACTS, PROFILE } from '@/data/content';
import CurrentYear from './CurrentYear';

export default function Footer() {
    const gh = CONTACTS.find((c) => c.id === 'github');
    const li = CONTACTS.find((c) => c.id === 'linkedin');
    const social = [
        { label: 'GitHub', href: gh?.href ?? null },
        { label: 'LinkedIn', href: li?.href ?? null },
    ];

    return (
        <footer className="foot">
            <div className="wrap">
                <div className="foot-in">
                    <a className="foot-brand" href="#inicio" aria-label={`${PROFILE.name}, voltar ao início`}>
                        <span>
                            <span className="foot-line">
                                <b className="foot-name" data-text={PROFILE.name} aria-hidden="true">{PROFILE.name}</b>
                                <span className="foot-caret" aria-hidden="true">_</span>
                            </span>
                            <small aria-hidden="true">{PROFILE.role}</small>
                        </span>
                    </a>
                    <nav className="foot-links" aria-label="Redes e contato">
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
                <p className="foot-copy">© <CurrentYear /> {PROFILE.name}</p>
            </div>
        </footer>
    );
}