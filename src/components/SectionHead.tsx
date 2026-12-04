import { ReactNode } from "react";
import styles from "./SectionHead.module.css";
import section from "@/styles/section.module.css";

interface Props {
    num: string;
    label: string;
    lines: ReactNode[];
    sub?: string;
}

export default function SectionHead({ num, label, lines, sub }: Props) {
    return (
        <div className="sh">
            <p className={`${styles.eyebrow} rv`}>
                <b>{num}</b> / {label}
            </p>
            <h2 className={styles.title}>
                {lines.map((l, i) => (
                    <span className="ln" key={i}>
                        <span>
                            {l}
                            {i < lines.length - 1 ? ' ' : null}
                        </span>
                    </span>
                ))}
            </h2>
            {sub ? <p className={`${section.sub} rv`}>{sub}</p> : null}
        </div>
    );
}