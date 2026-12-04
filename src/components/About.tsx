import { ABOUT, CONTACTS } from '@/data/content';
import { ph } from '@/lib/ph';
import SectionHead from './SectionHead';
import Image from 'next/image';
import styles from './About.module.css';
import section from '@/styles/section.module.css';
import buttons from '@/styles/buttons.module.css';

// contatos exibidos na seção (os dados vêm de CONTACTS, os mesmos da seção Contato)
const ABOUT_CONTACTS = (['email', 'linkedin'] as const)
    .map((id) => CONTACTS.find((c) => c.id === id))
    .filter((c): c is (typeof CONTACTS)[number] => Boolean(c?.href));

export default function About() {
    return (
        <section id="about" className={section.section} data-fx="section">
            <div className="wrap">
                <SectionHead
                    num="01"
                    label="Sobre mim"
                    lines={['Experiência prática', <>em front-end<em>.</em></>]}
                />
                <div className={styles.about}>
                    <div className={`${styles.frame} rv`}>
                        <div className={styles.photo}>
                            {ABOUT?.photoSrc ? (
                                <Image
                                    src={ABOUT.photoSrc}
                                    alt={ABOUT.photoLabel}
                                    fill
                                    sizes="(max-width: 960px) 460px, 40vw"
                                />
                            ) : (
                                <span>{ABOUT.photoLabel}</span>
                            )}
                        </div>
                    </div>
                    <div className="rv">
                        <p className={styles.big}>{ABOUT.big}</p>
                        <p>{ABOUT.text}</p>
                        <ul className={styles.path} aria-label="Trajetória">
                            {ABOUT.trajectory.map((step) => (
                                <li key={step.title}>
                                    <strong>{ph(step.title)}</strong>
                                    {'detail' in step && step.detail ? ph(step.detail) : null}
                                    {'items' in step && step.items ? (
                                        <ul className={styles.experience}>
                                            {step.items.map((it) => (
                                                <li key={it}>{it}</li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </li>
                            ))}
                        </ul>
                        <dl className={styles.facts}>
                            {ABOUT.facts.map(([k, v]) => (
                                <div key={k}>
                                    <dt>{k}</dt>
                                    <dd>{ph(v)}</dd>
                                </div>
                            ))}
                            {ABOUT_CONTACTS.map((c) => {
                                const external = /^https?:/.test(c.href ?? '');
                                return (
                                    <div key={c.id}>
                                        <dt>{c.label}</dt>
                                        <dd>
                                            <a
                                                className={styles.factLink}
                                                href={c.href ?? undefined}
                                                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                            >
                                                {c.value}
                                                {external ? <span className="visually-hidden"> (abre em nova aba)</span> : null}
                                            </a>
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                        <a
                            className={`${buttons.btn} ${buttons.secondary} ${buttons.small} ${styles.contactCta}`}
                            data-fx="press"
                            href="#contato"
                        >
                            Ver todos os contatos
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}