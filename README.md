# ConstruFort Materiais

Landing page comercial para uma loja fictícia de materiais de construção, criada como projeto de portfólio freelancer. A proposta é mostrar uma entrega completa para negócio local: identidade visual própria, experiência mobile-first, SEO básico e fluxo de orçamento direto pelo WhatsApp.

Demo: https://construfort-portfolio.vercel.app

Case study: https://construfort-portfolio.vercel.app/case-study

## Capturas

![Página inicial da ConstruFort Materiais](screenshots/home.png)

![Case study da ConstruFort Materiais](screenshots/case-study.png)

## Objetivo do projeto

Pequenas lojas de materiais de construção vendem muito por mensagem, mas frequentemente não têm uma página clara para transmitir confiança, apresentar categorias e transformar visitas mobile em pedidos de orçamento. A ConstruFort resolve esse cenário com uma landing page rápida, direta e orientada a conversão.

## Principais entregas

- Hero com foto de obra, overlay marrom, headline forte e CTA principal.
- Menu fixo com hamburger no mobile e navegação por seções.
- Benefícios, categorias de produtos, diferenciais, processo de compra, depoimentos fictícios, formulário/CTA e rodapé completo.
- Botão fixo de WhatsApp e CTAs contextuais por categoria.
- Formulário que monta uma mensagem estruturada e abre o WhatsApp.
- Página de apresentação do projeto em `case-study.html`.
- SEO básico com `title`, `description`, canonical, Open Graph, Twitter Cards, JSON-LD, `robots.txt` e `sitemap.xml`.
- Acessibilidade básica com skip link, labels, foco visível, `aria-expanded`, `aria-live`, textos alternativos e alvos de toque adequados.
- Configuração para deploy estático na Vercel.

## Tecnologias

- HTML5 semântico
- CSS3 mobile-first
- JavaScript puro
- Google Fonts
- Vercel para deploy estático
- Unsplash para imagens remotas otimizadas

## Estrutura

```txt
construfort-portfolio/
├── .gitignore
├── .vercelignore
├── case-study.html
├── favicon.svg
├── index.html
├── README.md
├── robots.txt
├── script.js
├── sitemap.xml
├── styles.css
├── TEST-CHECKLIST.md
└── vercel.json
```

## Rodar localmente

Opção com Python:

```bash
cd construfort-portfolio
python -m http.server 4173
```

Acesse:

```txt
http://localhost:4173
http://localhost:4173/case-study.html
```

Opção com Node:

```bash
cd construfort-portfolio
npx serve .
```

## Validação

Comandos úteis para revisar o projeto:

```bash
node --check script.js
npx --yes html-validate@latest index.html case-study.html
npx --yes stylelint@latest styles.css --config .stylelint-temp.json
```

O checklist manual completo está em [TEST-CHECKLIST.md](TEST-CHECKLIST.md).

## Deploy na Vercel

Este projeto é estático e não precisa de build.

1. Importe o repositório na Vercel.
2. Use o preset `Other`.
3. Deixe o comando de build vazio.
4. Publique o projeto.
5. Confirme se `canonical`, `robots.txt` e `sitemap.xml` apontam para o domínio final.

Arquivos auxiliares:

- `vercel.json`: headers de segurança e cache para CSS/JS.
- `.vercelignore`: evita envio de arquivos locais, credenciais, logs e pastas de dependências.

## Segurança

O projeto não usa variáveis de ambiente nem credenciais. O `.gitignore` e o `.vercelignore` bloqueiam `node_modules`, `.env`, `dist`, `.vercel`, `auth.json`, tokens, chaves e arquivos sensíveis comuns.

## Melhorias futuras

- Substituir telefone, CNPJ, endereço e redes sociais por dados reais.
- Adicionar catálogo real com filtros por categoria e disponibilidade.
- Integrar eventos de conversão no Google Analytics ou Vercel Web Analytics.
- Criar versão com CMS para gerenciar produtos, banners e depoimentos.
- Adicionar imagens próprias da loja, equipe e galpão.
- Localizar e comprimir imagens para reduzir dependência de serviços externos.
- Criar testes end-to-end automatizados para menu, CTAs e formulário.

## Observação sobre imagens

As fotos usam URLs otimizadas do Unsplash e devem ser substituídas por imagens próprias em um projeto real.
