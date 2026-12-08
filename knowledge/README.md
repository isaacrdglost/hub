# Conhecimento

Cada agente tem uma pasta própria. É assim que eles evoluem com o tempo.

```
knowledge/<agente>/
  inbox/        material bruto ainda não processado (transcrições, anotações, links, prints)
  sources/      material bruto já processado, guardado como referência
  notes/        conhecimento destilado, um arquivo por tema
  feedback.md   regras que vieram dos seus feedbacks
```

## Como alimentar um agente

1. Coloque o arquivo em `knowledge/<agente>/inbox/` (por exemplo a transcrição de um vídeo do YouTube).
2. Peça: "processa a inbox do copywriter" ou use `/aprender copywriter`.
3. O conteúdo vira uma ou mais notas em `notes/`, e o original vai para `sources/`.

Para registrar um feedback, diga algo como "feedback para o copywriter: nunca abrir post com pergunta" ou use `/feedback`.

O dashboard mostra tudo isso na página de cada agente.
