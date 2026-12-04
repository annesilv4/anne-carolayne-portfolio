import { SKILLS } from '@/data/content';
import SectionHead from './SectionHead';
import styles from './Skills.module.css';
import section from '@/styles/section.module.css';

export default function Skills() {
    return (
        <section id="skills" className={section.section} data-fx="section">
            <div className="wrap">
                <SectionHead
                    num="03"
                    label="Habilidades"
                    lines={[<>Com o que eu trabalho<em>.</em></>]}
                    sub="Tecnologias e práticas que uso no trabalho e nos estudos, organizadas por área."
                />
                <div className={styles.skills}>
                    {SKILLS.map((g) => (
                        <div className={`${styles.group} rv`} key={g.id}>
                            <h3>{g.title}</h3>
                            <p>{g.description}</p>
                            <ul className={styles.tags}>
                                {g.tags.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
