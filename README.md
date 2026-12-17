# Portfólio — Nvuala Canvula

Site estático (HTML/CSS/JS puros, sem build). Publicado no Vercel a partir do GitHub.

## Estrutura
```
├── index.html
├── styles.css
├── app.js
├── data/data.js        ← ÚNICO ficheiro de conteúdo
└── assets/
    ├── conquistas/     ← imagens dos badges (WebP pequenas)
    ├── projectos/      ← capturas dos dashboards
    └── certificados/
```

## Como actualizar
Pede no chat com o Claude ("adiciona este certificado", "novo projecto…"): ele edita `data/data.js`,
faz commit neste repositório e o Vercel publica sozinho. Também podes editar `data/data.js` à mão.

## Formato dos itens (`data/data.js`)
- **projectos**: `titulo, area, descricao, resultado, ferramentas[], ano, link, imagem, destaque`
- **certificados**: `titulo, emissor, area, data (AAAA-MM), horas, ferramentas[], descricao, link, ficheiro, imagem`
- **conquistas** (carrossel antes do rodapé): `titulo, emissor, data, imagem, icone, descricao`

`area` vazia = classificação automática por palavras-chave (`REGRAS` em `app.js`). Escrever um nome novo
cria a área, o filtro e o grupo automaticamente. Ícones das áreas em `areas`.

## Privacidade
Usa em `link` apenas URLs públicas de verificação. Não publiques documentos pessoais (BI, NIF, histórico).
