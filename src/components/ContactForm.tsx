'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CONTACTS } from '@/data/content';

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
        if (!form || !form.reportValidity()) return;
        const data = new FormData(form);
        const nome = String(data.get('nome') ?? '').trim();
        const mensagem = String(data.get('mensagem') ?? '').trim();
        const subject = `Contato pelo portfólio — ${nome}`;
        const body = `${mensagem}\n\n${nome}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setOpened(true);
    };

    return (
        <form className="form rv" ref={ref} onSubmit={submit} aria-describedby="form-nota">
            <div className="fld">
                <label htmlFor="f-nome">Nome</label>
                <input id="f-nome" name="nome" type="text" autoComplete="name" placeholder="Como posso te chamar?" required />
            </div>
            <div className="fld">
                <label htmlFor="f-msg">Mensagem</label>
                <textarea id="f-msg" name="mensagem" placeholder="Sobre o que você quer conversar?" required />
            </div>
            <p className="form-note" id="form-nota">
                Ao clicar em enviar, seu aplicativo de e-mail será aberto com a mensagem pronta. O envio é concluído por lá.
            </p>
            <p className="ok" role="status">
                {opened ? (
                    <>
                        Abrimos seu aplicativo de e-mail. Se nada aconteceu, escreva direto para{' '}
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    </>
                ) : null}
            </p>
            <button className="btn btn-p" type="submit">
                Enviar por e-mail
            </button>
        </form>
    );
}
