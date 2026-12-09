# bio-links

Links de bio com triagem por WhatsApp. Cada cliente é um arquivo em `src/clients/` e vira a página `/<slug>`.

## Novo cliente

1. Copie `src/clients/boa-festa.ts`, troque slug, textos, WhatsApp, Instagram e tema.
2. Imagens em `public/<slug>/`: foto ou logo (quadrado) e fotos de galeria, se tiver.
3. Ícone da aba: `favicon` com o logo. Sem logo, a aba mostra as iniciais (`monogram` ou as do nome).
4. Textura de fundo: `pattern` com a que combina com o ramo (`confetti`, `blueprint`). Para um ramo novo, crie a textura em `bio-page.module.css`.
5. Registre o cliente em `src/clients/index.ts`.
6. Corretor de imóveis: inclua o CRECI.
