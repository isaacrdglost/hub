# Hub

Espaço central de criação e desenvolvimento. Aqui ficam projetos, conteúdo, automações e o dashboard do hub.

## Stack

- Next.js (App Router) com TypeScript em modo `strict`
- Node 24, npm
- Estilo com CSS Modules ou Tailwind, sem bibliotecas de componentes pesadas sem necessidade

## Qualidade de código

- Tipagem explícita nas fronteiras (props, retornos de funções públicas, respostas de API). Nada de `any`.
- Componentes pequenos, com uma responsabilidade. Server Components por padrão; `"use client"` só quando houver interação.
- Nomes claros em inglês no código. Textos de interface em português.
- Antes de concluir uma tarefa: `npm run lint`, `npm run typecheck` e `npm run build` precisam passar.
- Sem código morto, sem comentários óbvios. Comentar apenas o porquê quando não for evidente.

## Diretrizes de escrita

Valem para textos de interface, conteúdo, documentação e respostas.

- Não usar travessões (— ou –). Usar vírgula, ponto, dois pontos ou parênteses.
- Não usar antíteses retóricas do tipo "não é X, é Y" ou "menos X, mais Y".
- Evitar vícios de texto de IA: listas de três adjetivos, frases de efeito, "mergulhar", "jornada", "revolucionar", exclamações em excesso, emojis decorativos.
- Tom direto, frases curtas, vocabulário natural do português brasileiro.

## Diretrizes de design

O foco é a experiência do usuário.

- Visual sóbrio. Paleta neutra com uma única cor de destaque usada com parcimônia.
- Sem degradês, glassmorphism, brilhos, neon, sombras exageradas ou qualquer estética "futurista".
- Tipografia como principal ferramenta de hierarquia. Espaçamento consistente em escala de 4px.
- Bordas finas e sombras sutis no lugar de efeitos.
- Animações curtas (150 a 200ms) e funcionais, respeitando `prefers-reduced-motion`.
- Acessibilidade: contraste AA, foco visível, navegação por teclado, labels em todos os controles.
- Estados sempre tratados: carregando, vazio, erro e sucesso.

## Agentes

Definidos em `.claude/agents/`. Cada um cuida de uma frente:

| Agente | Frente |
| --- | --- |
| `frontend` | Interface do dashboard e páginas em Next/React |
| `backend` | APIs, dados, integrações e conectores |
| `ux-reviewer` | Revisão de UI/UX e acessibilidade, sem editar código |
| `code-reviewer` | Revisão de qualidade, tipagem e bugs, sem editar código |
| `content` | Roteiros, posts, legendas e textos |
| `video` | Edição e processamento de vídeo e áudio com ffmpeg |
| `research` | Pesquisa e levantamento de referências |
