# Anne Carolayne — Portfólio

Portfólio pessoal de **Anne Carolayne**, desenvolvedora front-end. Trabalho com React, Next.js e TypeScript e tenho experiência profissional com manutenção de aplicações, integração de APIs e correção de bugs em projetos desenvolvidos em equipe.

O objetivo do portfólio é reunir, em uma única página, minha trajetória, as tecnologias com que trabalho, os projetos que desenvolvi e as formas de entrar em contato comigo, apoiando a busca por uma vaga de **Desenvolvedora Front-end Júnior**.

> **Contexto acadêmico:** o portfólio foi desenvolvido como exercício do curso **Desenvolvimento Full Stack em Python**, da [EBAC](https://ebaconline.com.br/), formação que ainda está em andamento.

## Demonstração online

> O link da versão publicada será adicionado aqui após o deploy.

## Sobre o projeto

O site é uma aplicação de página única construída com **React** e **Next.js** (App Router), organizada em seções:

| Seção           | Conteúdo                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------- |
| **Início**      | Nome, cargo, disponibilidade, resumo profissional e uma cena 3D interativa                     |
| **Sobre mim**   | Foto, apresentação, linha do tempo da trajetória, informações rápidas e contatos (e-mail e LinkedIn) |
| **Projetos**    | Cards com descrição, contribuição, tecnologias, captura de tela e links de demonstração e código |
| **Habilidades** | Tecnologias e práticas agrupadas em front-end, frameworks e bibliotecas, ferramentas e prática  |
| **Contato**     | Links para GitHub, LinkedIn e e-mail, e formulário de mensagem                                 |

Todo o conteúdo exibido (textos, projetos, habilidades e contatos) fica centralizado em [`src/data/content.ts`](src/data/content.ts).

## Tecnologias utilizadas

- [Next.js 16](https://nextjs.org/) (App Router) e `next/image`
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- **CSS Modules**, com um `globals.css` reservado às variáveis e aos estilos globais
- [Motion](https://motion.dev/): animações de entrada, efeitos ligados à rolagem e microinterações
- [Three.js](https://threejs.org/): cena 3D do topo da página, com shaders próprios
- [Fontsource](https://fontsource.org/): fontes Anton, Bricolage Grotesque e JetBrains Mono servidas localmente
- [ESLint](https://eslint.org/) com a configuração do Next.js

## Projetos apresentados

### DevArticles

Blog de artigos e tutoriais sobre desenvolvimento web, com leitura organizada por assunto e pesquisa integrada.

- **Funcionalidade principal:** publicação de artigos com páginas por assunto, busca com filtro por assunto e ordenação, e tema claro e escuro.
- **Tecnologias:** Next.js, React, TypeScript e CSS Modules.
- **Minha contribuição:** desenvolvimento completo, incluindo rotas dinâmicas com geração estática, busca com filtro e ordenação, páginas de categoria e interface responsiva.
- **Repositório:** [github.com/annesilv4/devarticles-blog](https://github.com/annesilv4/devarticles-blog)
- **Demonstração:** [devarticles-blog.vercel.app](https://devarticles-blog.vercel.app)

### Micro Frontends — Restaurante

Sistema de pedidos para restaurante dividido em três aplicações Next.js independentes, integradas no navegador com Module Federation. Projeto desenvolvido durante o curso da EBAC e ampliado depois para o portfólio.

- **Funcionalidade principal:** cardápio e pedido em micro frontends separados, que se comunicam para montar o pedido com quantidades e total atualizados.
- **Tecnologias:** Next.js, React, Module Federation, Webpack, CSS Modules e Vercel.
- **Minha contribuição:** desenvolvimento das aplicações, da comunicação entre elas e do deploy independente de cada uma na Vercel.
- **Repositório:** [github.com/annesilv4/micro-frontends-restaurante](https://github.com/annesilv4/micro-frontends-restaurante)
- **Demonstração:** [container-sage.vercel.app](https://container-sage.vercel.app)

### Calculadora IMC

Aplicação web que calcula o IMC a partir do peso e da altura e mostra o resultado com a classificação correspondente.

- **Funcionalidade principal:** cálculo do IMC a partir do peso e da altura, com exibição do resultado e da classificação.
- **Tecnologias:** HTML, CSS e JavaScript.
- **Minha contribuição:** construção da interface, do formulário de peso e altura e da exibição do resultado.
- **Repositório:** [github.com/annesilv4/calculadora-imc](https://github.com/annesilv4/calculadora-imc)
- **Demonstração:** [calculadoraimc-rho.vercel.app](https://calculadoraimc-rho.vercel.app)

## Funcionalidades

- **Navegação entre seções** com rolagem suave e destaque da seção atual no menu.
- **Layout responsivo** para desktop, tablet e celular, com menu próprio para telas menores.
- **Barra de progresso** de leitura no cabeçalho e botão para voltar ao topo.
- **Cena 3D no topo da página**, carregada sob demanda e com leve inclinação acompanhando o mouse.
- **Animações** de entrada dos elementos, efeito de "decodificação" no nome do cabeçalho e do rodapé e faixa animada de tecnologias.
- **Apresentação de projetos** com captura de tela, contribuição, tecnologias e links para demonstração e repositório.
- **Seção de habilidades** organizada por área.
- **Formulário de contato** com validação de nome, e-mail e mensagem. Ao enviar, o aplicativo de e-mail do visitante abre com a mensagem pronta (`mailto:`); o envio é concluído por lá, sem necessidade de back-end.
- **Acessibilidade:** link para pular ao conteúdo, foco visível, rótulos nos campos e respeito à preferência de "reduzir movimento" do sistema, que desliga as animações.

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz, metadados e fontes
│   ├── page.tsx            # Página principal (monta as seções)
│   └── globals.css         # Variáveis e estilos globais
├── components/             # Um componente por seção, cada um com seu .module.css
│   ├── Header.tsx          # Cabeçalho, navegação e menu mobile
│   ├── Hero.tsx            # Início (com HeroCanvas.tsx, a cena 3D)
│   ├── About.tsx           # Sobre mim
│   ├── Project.tsx         # Projetos (com ProjectCover.tsx)
│   ├── Skills.tsx          # Habilidades
│   ├── Contact.tsx         # Contato (com ContactForm.tsx)
│   ├── Footer.tsx          # Rodapé
│   └── ...                 # SectionHead, ScrollToTop, PortfolioEffects, CurrentYear
├── data/
│   └── content.ts          # Textos, projetos, habilidades e contatos
├── lib/
│   ├── effects.ts          # Animações e interações da página (Motion)
│   ├── hero-scene.ts       # Cena 3D (Three.js)
│   └── useActiveSection.ts # Hook que identifica a seção visível
└── styles/                 # Módulos CSS compartilhados (botões, seções, cursor)
public/                     # Foto de perfil e capturas dos projetos
```

## Como executar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/) 20.9 ou superior e npm.

1. Clone o repositório:

   ```bash
   git clone https://github.com/annesilv4/anne-carolayne-portfolio.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd anne-carolayne-portfolio
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts disponíveis

| Comando         | Descrição                                |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento     |
| `npm run build` | Gera a versão de produção                |
| `npm run start` | Executa a versão de produção já gerada   |
| `npm run lint`  | Verifica o código com o ESLint           |

## Contato

- **LinkedIn:** [Anne Carolayne Barbosa da Silva](https://linkedin.com/in/anne-carolayne-barbosa-da-silva-468a8a396)
- **GitHub:** [annesilv4](https://github.com/annesilv4)
- **E-mail:** [annecarolayne.dev@gmail.com](mailto:annecarolayne.dev@gmail.com)
