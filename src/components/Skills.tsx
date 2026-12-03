import { SKILLS } from '@/data/content';
import SectionHead from './SectionHead';

export default function Skills() {
    return (
        <section id="skills" className="sec">
            <div className="wrap">
                <SectionHead
                    num="03"
                    label="Habilidades"
                    lines={[<>Com o que eu trabalho<em>.</em></>]}
                    sub="Tecnologias e práticas que uso no trabalho e nos estudos, organizadas por área."
                />
                <div className="skills">
                    {SKILLS.map((g) => (
                        <div className="sk rv" key={g.id}>
                            <h3>{g.title}</h3>
                            <p>{g.description}</p>
                            <ul className="tags">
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
