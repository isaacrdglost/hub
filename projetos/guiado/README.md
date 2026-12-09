---
hub: Guiado
agente: guiado
---

# Guiado MEI

## O que é

Painel de gestão do CNPJ para MEI digital. A pessoa informa o CNPJ, o Guiado busca os dados na Receita e monta o painel em cerca de dois minutos, sem formulário e sem envio de documento.

O painel mostra:
- DAS do mês com valor e vencimento, e atalho para o portal com o CNPJ preenchido
- limite anual: quanto já faturou, quanto cabe e projeção
- situação cadastral do CNPJ
- calendário de obrigações (DASN-SIMEI, atualização cadastral)
- notas fiscais (NFS-e) centralizadas
- alertas no painel e por e-mail

Ele mostra, avisa, calcula e preenche. O pagamento do DAS acontece no portal do governo. Não prometa que o app resolve sozinho.

## Para quem

MEI que trabalha sozinho e não tem contador: prestadores de serviço digitais, e também manicure, confeiteira, eletricista, motorista. Trabalha entre um cliente e outro. As dores reais: esquecer prazo, pagar multa, estourar o limite e descobrir pendência na hora em que um cliente pede documento.

## Oferta

- Plano Free, gratuito. Confirmar o nome exato antes de usar em post.
- Plano anual, com suporte para migrar de MEI para ME.

**A confirmar com o usuário antes de usar em qualquer peça:**
- "DASN feita por especialistas": o que inclui e em qual plano.
- "3 meses grátis": se vale para os dois planos.
- "Mais de 130 profissionais cuidam do MEI pelo Guiado todo dia" (prova social do site): conferir o número atual.

## Voz e tom

- Título do site: "Seu CNPJ organizado automaticamente."
- Slogan (site e bio): "Você manda bem no que faz. A gente cuida do seu CNPJ." Use depois de um fato concreto sobre o que o app faz.
- Direto, próximo, com cenas reais da rotina do MEI. Começa pela dor e pela data (dia 20, dezembro, cliente pedindo documento). O produto entra depois.

## Links

- Site: https://seuguiado.com.br
- Instagram: @seuguiado

## Estado atual

Seis posts publicados no feed e um lote de três prontos em 09/12/2026 (`posts/2026-12-09-dezembro/`). Pauta, pilares e o que já saiu em `conhecimento/instagram.md`.

## Como trabalhar neste projeto

1. Leia `feedback.md`, `historico.md` e as notas de `conhecimento/`:
   - `marca.md`: cores, contraste, fontes, logo e o sistema das artes do feed
   - `instagram.md`: pilares, CTA por pilar, posts publicados e ideias de pauta
   - `regras-mei.md`: limite, DAS, multas e prazos conferidos
2. Para legendas, siga também `knowledge/copywriter/notes/instagram-legendas.md`.
3. Veja o quadro: `node scripts/hub.mjs board Guiado`.
4. Cada lote de posts fica em `posts/AAAA-MM-DD-tema/` com as artes e `legendas.md`.
5. Números e regras do MEI só depois de conferir em fonte oficial. Se mudar, atualize `regras-mei.md`.
