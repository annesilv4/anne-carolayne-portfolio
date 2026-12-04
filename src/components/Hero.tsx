import { Fragment } from 'react';
import { PROFILE } from '@/data/content';
import HeroCanvas from './HeroCanvas';
import styles from './Hero.module.css';
import buttons from '@/styles/buttons.module.css';

export default function Hero() {
    return (
        <>
            <section id="inicio" className={styles.hero}>
                <div className={`wrap ${styles.grid}`}>
                    <p className={`${styles.tag} m-in`}>
                        <span className={styles.pulse} aria-hidden="true" />
                        <b>{PROFILE.status}</b>
                        <i aria-hidden="true" />
                        <span className={styles.location}>{PROFILE.location}</span>
                    </p>
                    <div id="heroText" className={styles.text}>
                        <h1>
                            <span className="ln"><span>Anne </span></span>
                            <span className="ln"><span>Carolayne<em>.</em></span></span>
                        </h1>
                        <p className={`${styles.role} m-in`}>{PROFILE.role} Júnior</p>
                        <p className={`${styles.lead} m-in`}>{PROFILE.lead}</p>
                        <div className={`${styles.cta} m-in`}>
                            <a className={`${buttons.btn} ${buttons.primary}`} data-fx="press" href="#projects">Ver projetos</a>
                            <a className={`${buttons.btn} ${buttons.secondary}`} data-fx="press" href="#contato">Entrar em contato</a>
                        </div>
                    </div>
                    <div className={styles.visual} data-fx="hero-visual">
                        <HeroCanvas />
                    </div>
                </div>
            </section>

            <div className={styles.marquee} aria-hidden="true">
                <div className={styles.marqueeTrack}>
                    {[0, 1].map((k) => (
                        <Fragment key={k}>
                            {PROFILE.marquee.map((w) => (
                                <span key={`${k}-${w}`}>{w}</span>
                            ))}
                        </Fragment>
                    ))}
                </div>
            </div>
        </>
    );
}
