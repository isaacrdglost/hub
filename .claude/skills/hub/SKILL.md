---
name: hub
description: Mantém o dashboard do hub (projetos, quadros Kanban e linha do tempo) em sincronia com o trabalho feito na conversa, usando o CLI scripts/hub.mjs. Use ao começar, avançar ou concluir uma tarefa relevante, ao criar um projeto, ou quando o usuário perguntar o que está em andamento.
---

# Hub

O dashboard publicado é onde o usuário acompanha tudo. O CLI `node scripts/hub.mjs` lê e escreve nele.

## Quando usar

- **Pedido novo com mais de um passo:** procure a tarefa no quadro (`hub board <projeto>`). Se não existir, crie com `hub task add`, já na etapa de andamento e com o agente responsável.
- **Mudou de etapa:** mova a tarefa (`hub task move <id> "Revisão"`). Ao terminar, `hub task done <id>`.
- **Trabalho pronto (roteiro, copy, prompts, proposta):** publique como entrega da tarefa com `hub deliver add <tarefa> "Título" --file arquivo.md --actor <agente>`. Uma entrega por peça, para o usuário aprovar cada uma. Depois mova a tarefa para a etapa de revisão.
- **Usuário pediu ajuste numa entrega:** atualize a mesma entrega (`hub deliver update <id> --file ... --status review`). Não crie outra.
- **Marco que vale registrar** (deploy feito, decisão tomada, bloqueio): `hub log "..." --project <projeto>`.
- **Projeto novo:** `hub project add "Nome" --flow dev|content|simple --desc "..."`.
- **"O que está rolando?":** `hub status`.

Pedidos pequenos de uma resposta só não precisam de tarefa.

## Regras

- Títulos curtos no imperativo, em português, sem travessões.
- A descrição (Observações) é do usuário: briefing e contexto. Nunca sobrescreva com o resultado do trabalho; resultado vai em entrega.
- Não registre segredos (tokens, senhas) em nenhum campo.
- Se o CLI responder que não há configuração (`HUB_API_TOKEN` ausente ou hub fora do ar), siga o trabalho e avise o usuário em uma linha.

## Comandos

```
hub status
hub projects
hub project add "Nome" [--flow dev|content|simple] [--desc "..."]
hub board <projeto>
hub task add <projeto> "Título" [--stage "Etapa"] [--agent copywriter] [--priority high] [--desc "..."]
hub task move <id> "Etapa"
hub task done <id>
hub task update <id> [--title ...] [--desc ...] [--agent ...] [--priority low|medium|high]
hub task rm <id>
hub deliver add <tarefa> "Título" --file entrega.md [--status review] [--actor copywriter]
hub deliver update <id> [--file ...] [--title ...] [--status draft|review|changes|approved]
hub deliver rm <id>
hub log "mensagem" [--project ...]
```

Status de entrega: `draft` (rascunho), `review` (em revisão, padrão), `changes` (ajustar), `approved` (aprovada).

Projetos aceitam nome ou id. Etapas aceitam nome, sem diferenciar maiúsculas.
