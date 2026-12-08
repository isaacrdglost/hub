---
name: feedback
description: Registra um feedback do usuário como regra permanente de um agente do hub em knowledge/<agente>/feedback.md. Use quando o usuário corrigir ou aprovar um resultado ("não gostei disso", "sempre faça assim", "feedback para o copywriter") de forma que valha para trabalhos futuros.
argument-hint: "<agente> <feedback>"
---

# Feedback

1. Identifique o agente. Se o feedback valer para todos, use o `CLAUDE.md` da raiz em vez de um agente.
2. Transforme o comentário em uma regra acionável, curta e no imperativo. Inclua o motivo quando o usuário der um.
3. Leia `knowledge/<agente>/feedback.md`. Se já existir regra parecida, atualize-a em vez de duplicar. Se a nova contradizer uma antiga, substitua a antiga.
4. Insira no topo da lista, logo abaixo do cabeçalho:

```markdown
- **AAAA-MM-DD**: Regra. _Motivo: ..._
```

5. Confirme em uma linha qual regra foi registrada.

Sem travessões e sem antíteses no texto da regra.
