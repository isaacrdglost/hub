# Hub

Espaço central de criação e desenvolvimento. Aqui ficam projetos, conteúdo, automações e o dashboard do hub.

## Estrutura

```
dashboard/          app Next.js do hub (projetos, atividade, agentes, skills)
projetos/<slug>/    cérebro de cada projeto: README, feedback, histórico, conhecimento
sites/bio-links/    links de bio dos clientes (um arquivo por cliente em src/clients)
scripts/hub.mjs     CLI que liga esta conversa ao dashboard publicado
docs/deploy.md      como publicar na Vercel
knowledge/<agente>/ conhecimento de cada agente: inbox, sources, notes, feedback.md
catalog/skills.json curadoria de skills (instaladas, para avaliar, descartadas)
.claude/agents/     definição dos agentes
.claude/skills/     skills instaladas; origem e licença em SOURCES.md
```

Agentes, skills e conhecimento vêm dos arquivos (atualizam a cada deploy). Projetos, tarefas, atividade e sessões vêm do Postgres (`dashboard/src/lib/db/schema.ts`). Sem `DATABASE_URL`, o desenvolvimento usa PGlite em `dashboard/.data/`. Ao mudar o schema: `npm run db:generate`.

Ao instalar ou descartar uma skill, atualize `catalog/skills.json` e `.claude/skills/SOURCES.md`.

## Projetos e cérebros

Cada operação do usuário é um projeto com três partes ligadas pelo nome:

1. **Cérebro** em `projetos/<slug>/` (veja `projetos/README.md`): o que é, oferta, voz, feedback, histórico e conhecimento.
2. **Agente** em `.claude/agents/<slug>.md`, que lê o cérebro antes de trabalhar.
3. **Quadro** no dashboard, com o mesmo nome do campo `hub` do README. A página do projeto mostra o cérebro.

Projetos atuais: `sites` (freela de sites), `captalento` (CapTalento RH), `natal-da-hera` (campanha pessoal) e `guiado` (Guiado MEI, mantido em outra conversa). Para trabalhar em um projeto, use o agente dele.

O repositório é público: contatos e dados de clientes ficam em `projetos/<slug>/privado/` (fora do git) ou no quadro.

## Quadro do hub

O usuário acompanha o trabalho pelo dashboard. Use a skill `hub` para manter os quadros em dia: crie a tarefa ao começar algo com mais de um passo, mova ao avançar e conclua ao terminar.

## Skills de terceiros

Antes de instalar, leia o conteúdo inteiro e verifique licença, scripts executáveis e chamadas de rede. Skills que baixam instruções remotas em tempo de uso ficam fora.

## Stack

- Next.js 16 (App Router, `cacheComponents`) com TypeScript em modo `strict`. Esta versão tem APIs novas: consulte `dashboard/node_modules/next/dist/docs/` antes de escrever código Next.
- Node 24, npm
- Estilo com CSS Modules ou Tailwind, sem bibliotecas de componentes pesadas sem necessidade

## Qualidade de código

- Tipagem explícita nas fronteiras (props, retornos de funções públicas, respostas de API). Nada de `any`.
- Componentes pequenos, com uma responsabilidade. Server Components por padrão; `"use client"` só quando houver interação.
- Nomes claros em inglês no código. Textos de interface em português.
- Antes de concluir uma tarefa, dentro de `dashboard/`: `npm run lint`, `npm run typecheck` e `npm run build` precisam passar. Para rodar: `npm run dev`.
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

Definidos em `.claude/agents/`. Cada um cuida de uma frente e consulta `knowledge/<agente>/` antes de trabalhar. As skills `aprender` e `feedback` alimentam essas pastas.

| Agente | Frente |
| --- | --- |
| `frontend` | Interface do dashboard e páginas em Next/React |
| `backend` | APIs, dados, integrações e conectores |
| `ux-reviewer` | Revisão de UI/UX e acessibilidade, sem editar código |
| `code-reviewer` | Revisão de qualidade, tipagem e bugs, sem editar código |
| `copywriter` | Copy, roteiros, posts, legendas e textos na voz do usuário |
| `video` | Edição com ffmpeg e vídeo programático com Remotion |
| `research` | Pesquisa e levantamento de referências |
| `sites` | Projeto Sites: leads, ofertas e links de bio (`sites/bio-links`) |
| `captalento` | Projeto CapTalento RH: recrutamento, método Vaga Certa |
| `guiado` | Projeto Guiado MEI: Instagram @seuguiado, posts, legendas e artes |
