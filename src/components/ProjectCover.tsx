import type { Project } from '@/data/content';

/** Capa tipográfica provisória. Quando houver captura real, preencha `PROJECTS[n].image`. */
export default function ProjectCover({ p }: { p: Project }) {
    return (
        <div className="cover" aria-hidden="true">
            <span className="cover-cat">{p.category}</span>
            <strong className="cover-name">{p.name}</strong>
            <span className="cover-stack">{p.technologies.join(' · ')}</span>
        </div>
    );
}
