import { PROJECTS, type Project } from '@/data/content';
import { isPh, ph } from '@/lib/ph';
import SectionHead from './SectionHead';
import ProjectCover from './ProjectCover';
import styles from './Project.module.css';
import section from '@/styles/section.module.css';
import buttons from '@/styles/buttons.module.css';

function ProjectCard({ p }: { p: Project }) {
    const incomplete = [p.category, p.name, p.description, p.contribution, ...p.technologies].some(isPh);
    const links = [
        p.demoUrl ? { href: p.demoUrl, label: 'Ver no Vercel' } : null,
        p.repoUrl ? { href: p.repoUrl, label: 'Ver no GitHub' } : null,
    ].filter((l): l is { href: string; label: string } => l !== null);

    return (
        <article className={`${styles.card} rv`}>
            <div className={styles.media}>
                {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={styles.image} src={p.image} alt={`Captura de tela do projeto ${p.name}`} loading="lazy" />
                ) : (
                    <ProjectCover p={p} />
                )}
            </div>
            <div className={styles.info}>
                <div className={styles.top}>
                    <span className={styles.number} aria-hidden="true">{p.id}</span>
                    {incomplete ? <span className={styles.draft}>Informações a preencher</span> : null}
                </div>
                <p className={styles.category}>{ph(p.category)}</p>
                <h3>{ph(p.name)}</h3>
                <p>{ph(p.description)}</p>
                <p className={styles.contribution}>
                    <b>Minha contribuição</b>
                    <span>{ph(p.contribution)}</span>
                </p>
                <ul className={styles.chips} aria-label="Tecnologias utilizadas">
                    {p.technologies.map((t, i) => (
                        <li key={`${t}-${i}`} className={isPh(t) ? 'ph' : undefined}>
                            {t}
                        </li>
                    ))}
                </ul>
                {links.length ? (
                    <div className={styles.actions}>
                        {links.map((l, i) => (
                            <a
                                key={l.href}
                                className={`${buttons.btn} ${i === 0 ? buttons.primary : buttons.secondary} ${buttons.small}`}
                                data-fx="press"
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {l.label}
                                <span className="visually-hidden"> ({p.name}, abre em nova aba)</span>
                            </a>
                        ))}
                    </div>
                ) : null}
            </div>
        </article>
    );
}

export default function Projects() {
    return (
        <section id="projects" className={section.section} data-fx="section">
            <div className="wrap">
                <SectionHead
                    num="02"
                    label="Projetos"
                    lines={[<>O que já construí<em>.</em></>]}
                    sub="Projetos que desenvolvi, todos com o código aberto no GitHub."
                />
                <div className={styles.grid}>
                    {PROJECTS.map((p) => (
                        <ProjectCard key={p.id} p={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}
