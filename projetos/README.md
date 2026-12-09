# Projetos

Cada pasta aqui é o cérebro de um projeto. O agente do projeto lê essa pasta antes de qualquer trabalho, e o dashboard mostra o cérebro na página do projeto.

## Estrutura

```
projetos/<slug>/
  README.md        o cérebro: o que é, público, oferta, voz, links e estado atual
  feedback.md      regras aprendidas com o usuário (mais recente no topo)
  historico.md     o que aconteceu, por data
  conhecimento/    notas de apoio (oferta, processos, referências)
  privado/         dados pessoais ou de clientes; fica fora do git
```

O `README.md` começa com:

```
---
hub: <nome do projeto no dashboard>
agente: <slug do agente em .claude/agents>
---
```

## Como manter

- Terminou algo relevante: uma linha em `historico.md` e o quadro do projeto atualizado (skill `hub`).
- O usuário corrigiu ou aprovou algo que vale para o futuro: regra em `feedback.md` (skill `feedback`).
- Material novo (transcrição, referência, print): vira nota em `conhecimento/` (skill `aprender`).
- O repositório é público: contatos, telefones e dados de clientes vão em `privado/` ou no quadro do hub.

## Projeto novo

1. Copie `_modelo/` para `projetos/<slug>/`.
2. Crie o projeto no dashboard com o mesmo nome do campo `hub`.
3. Crie o agente em `.claude/agents/<slug>.md` (copie o de `sites`) e adicione o slug em `AGENT_OPTIONS` do dashboard.
