'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CONTACTS } from '@/data/content';
import styles from './ContactForm.module.css';
import buttons from '@/styles/buttons.module.css';

const EMAIL = CONTACTS.find((c) => c.id === 'email')?.value ?? '';

/**
 * Formulário de contato via `mailto:`: monta a mensagem e abre o aplicativo de e-mail da pessoa,
 * que conclui o envio por lá. Nada é enviado por este site.
 */
export default function ContactForm() {
    const [opened, setOpened] = useState(false);
    const ref = useRef<HTMLFormElement>(null);

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = ref.current;
        if (!form) return;
        // campos preenchidos só com espaços passam no `required`, mas ficariam vazios no e-mail
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((field) => {
            field.setCustomValidity(field.value.trim() ? '' : 'Preencha este campo.');
        });
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const nome = String(data.get('nome') ?? '').trim();
        const email = String(data.get('email') ?? '').trim();
        const mensagem = String(data.get('mensagem') ?? '').trim();
        const subject = 'Contato pelo portfólio';
        // CRLF é a quebra de linha padrão no corpo de um mailto: (RFC 6068)
        const body = [`Nome: ${nome}`, `E-mail: ${email}`, 'Mensagem:', mensagem].join('\n').replace(/\r?\n/g, '\r\n');
        // o e-mail do visitante vai só no corpo; o destinatário é sempre o e-mail profissional
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setOpened(true);
    };

    // a mensagem de "preencha este campo" some assim que a pessoa volta a digitar
    const clearCustomError = (e: FormEvent<HTMLFormElement>) => {
        const field = e.target as HTMLInputElement | HTMLTextAreaElement;
        if (field.validationMessage) field.setCustomValidity('');
    };

    return (
        <form className={`${styles.form} rv`} ref={ref} onSubmit={submit} onInput={clearCustomError} aria-describedby="form-nota">
            <div className={styles.field}>
                <label htmlFor="f-nome">Nome</label>
                <input id="f-nome" name="nome" type="text" autoComplete="name" placeholder="Como posso te chamar?" required />
            </div>
            <div className={styles.field}>
                <label htmlFor="f-email">E-mail</label>
                {/* type="email" valida o formato; o pattern exige também um domínio com ponto (ex.: nome@dominio.com) */}
                <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="Para eu te responder"
                    pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                    title="Informe um e-mail válido, como nome@dominio.com"
                    required
                />
            </div>
            <div className={styles.field}>
                <label htmlFor="f-msg">Mensagem</label>
                <textarea id="f-msg" name="mensagem" placeholder="Sobre o que você quer conversar?" required />
            </div>
            <p className={styles.note} id="form-nota">
                Ao clicar em enviar, seu aplicativo de e-mail será aberto com a mensagem pronta. O envio é concluído por lá.
            </p>
            <p className={styles.status} role="status">
                {opened ? (
                    <>
                        Seu aplicativo de e-mail deve abrir com a mensagem pronta. Revise e envie por lá. Se ele não abrir, escreva direto para{' '}
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    </>
                ) : null}
            </p>
            <button className={`${buttons.btn} ${buttons.primary}`} data-fx="press" type="submit">
                Enviar por e-mail
            </button>
        </form>
    );
}
