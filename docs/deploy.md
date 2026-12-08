# Publicar o hub na Vercel

## 1. Banco de dados

Projetos, tarefas e atividade ficam em Postgres. Qualquer provedor serve. O mais simples é o **Neon** pelo Marketplace da Vercel (plano gratuito), porque ele cria a variável `DATABASE_URL` sozinho.

## 2. Projeto na Vercel

1. Importe o repositório `hub` do GitHub.
2. Em **Root Directory**, escolha `dashboard`.
3. Deixe marcada a opção **Include files outside the root directory**. O dashboard lê `knowledge/`, `catalog/` e `.claude/` da raiz.
4. O comando de build já vem do `dashboard/vercel.json`: ele aplica as migrações do banco e depois gera o site.

## 3. Variáveis de ambiente

| Variável | Para quê |
| --- | --- |
| `DATABASE_URL` | Conexão com o Postgres. Use a URL com pooling. |
| `HUB_PASSWORD` | Senha para entrar no hub. Sem ela, o hub não abre. |
| `HUB_SECRET` | Assina o cookie de sessão. Gere com `openssl rand -base64 32`. |
| `HUB_API_TOKEN` | Token do CLI e dos hooks. Gere com `openssl rand -hex 32`. |
| `NEXT_PUBLIC_HUB_TIMEZONE` | Opcional. Padrão `America/Sao_Paulo`. |

Depois de salvar as variáveis, faça um novo deploy.

## 4. Ligar esta conversa ao hub

No codespace, copie `.env.hub.example` para `.env.hub` e preencha `HUB_URL` e `HUB_API_TOKEN`. A partir daí:

- os hooks em `.claude/settings.json` registram cada sessão do Claude Code em **Atividade**;
- o CLI `node scripts/hub.mjs` cria e move tarefas nos quadros.

Para pausar o envio das conversas, use `HUB_HOOKS=off` no `.env.hub`.

## O que vem do git e o que vem do banco

| Conteúdo | Origem | Quando atualiza |
| --- | --- | --- |
| Projetos, tarefas, atividade, sessões | Postgres | Na hora |
| Agentes, skills, conhecimento | Arquivos do repositório | A cada push, com o novo deploy |
