---
hub: Sites
agente: sites
---

# Sites (freela)

## O que é

Freela de páginas para pequenos negócios: páginas de conversão e links de bio com triagem por WhatsApp. Prospecção ativa pelo WhatsApp, nichos de eventos, clínicas, advocacia e corretores.

## Oferta

- **Página de conversão:** modelos por nicho em https://isaac-paginas-de-conversao.vercel.app. Preço abaixo do mercado enquanto o portfólio cresce.
- **Link de bio com triagem:** R$ 219,99 no Pix, ou 2x de R$ 110 sem juros no cartão, ativo por 1 ano. Esse preço é só do link de bio; a página completa tem preço próprio. Vai pronto, com a cara do cliente, para quem recusa a página por preço.

Detalhes em `conhecimento/oferta.md`.

## Voz e tom

Mensagens curtas e quebradas, espelhando o tom do lead, sem fórmulas de atendimento. Detalhes em `conhecimento/voz-whatsapp.md`.

## Links

- Portfólio: https://isaacrdglost.github.io/portifolio/
- Modelos: https://isaac-paginas-de-conversao.vercel.app
- Links de bio no ar: https://link-da-bio-pdac.vercel.app/<slug> (código em `sites/bio-links/`, ver `conhecimento/bio-links.md`)

## Estado atual

A fonte única dos leads é o CRM no Notion, dentro da página "Prospecção ativa · Páginas de Conversão", junto com o Playbook de mensagens e o Diário. Leia antes de agir e atualize o card depois. O quadro Sites do hub fica para o trabalho de produção (páginas e entregas). Nomes e contatos dos leads nunca entram neste repositório.

## Como trabalhar neste projeto

1. Leia `feedback.md` e as notas de `conhecimento/`.
2. Leia o CRM e o Playbook no Notion (preços, textos e regras de envio). Veja também o quadro: `node scripts/hub.mjs board Sites`.
3. Mensagens para leads saem como rascunho para aprovação. Nada é enviado sem o usuário.
4. Link de bio novo: siga o `README.md` de `sites/bio-links/`.
