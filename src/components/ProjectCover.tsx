import type { Project } from '@/data/content';
import styles from './Project.module.css';

/** Capa tipográfica provisória. Quando houver captura real, preencha `PROJECTS[n].image`. */
export default function ProjectCover({ p }: { p: Project }) {
    return (
        <div className={styles.cover} aria-hidden="true">
            <span className={styles.coverCategory}>{p.category}</span>
            <strong className={styles.coverName}>{p.name}</strong>
            <span className={styles.coverStack}>{p.technologies.join(' · ')}</span>
        </div>
    );
}
