# Checklist de testes

Use este arquivo antes de publicar uma alteração ou enviar o projeto para um cliente. Marque os itens conforme forem verificados.

## Comandos automatizados

- [ ] `node --check script.js`
- [ ] `npx --yes html-validate@latest index.html case-study.html`
- [ ] `npx --yes stylelint@latest styles.css --config .stylelint-temp.json`
- [ ] Lighthouse mobile com nota 90+ em Performance, Acessibilidade, Boas Práticas e SEO.

## Responsividade

- [ ] Testar em 320px, 375px, 430px, 768px, 1024px e 1440px.
- [ ] Menu hamburger abre e fecha no mobile.
- [ ] Links do menu fecham a navegação ao tocar.
- [ ] Grid de benefícios fica em 1 coluna no mobile.
- [ ] Grid de produtos fica em 1 coluna no mobile, 2 colunas em tablet e 3 no desktop.
- [ ] Seção de confiança empilha no mobile e fica 50/50 no desktop.
- [ ] Página de case study mantém header e CTAs legíveis no mobile.
- [ ] Botão flutuante de WhatsApp não cobre campos críticos do formulário.
- [ ] Hero mantém imagem com `object-fit: cover`.
- [ ] Textos não estouram containers nos breakpoints testados.
- [ ] Alvos de toque têm pelo menos 48px nos principais botões e links.

## Acessibilidade

- [ ] Navegação por teclado passa por menu, CTAs, cards, formulário e rodapé.
- [ ] Foco visível aparece em todos os controles.
- [ ] Botão do menu atualiza `aria-expanded`.
- [ ] Inputs têm labels associados.
- [ ] Mensagem do formulário usa `aria-live`.
- [ ] Imagens possuem `alt` descritivo.
- [ ] Links externos usam `target="_blank"` com `rel="noopener"`.
- [ ] Contraste dos textos principais é legível.
- [ ] Existe skip link para pular ao conteúdo.

## Performance

- [ ] Imagens abaixo da dobra usam `loading="lazy"`.
- [ ] JavaScript carrega com `defer`.
- [ ] Página não depende de bibliotecas JavaScript pesadas.
- [ ] CSS e JS têm cache configurado em `vercel.json`.
- [ ] Imagem principal usa `fetchpriority="high"` somente na dobra inicial.

## Conversão

- [ ] CTA do hero abre WhatsApp com mensagem correta.
- [ ] Botão flutuante abre WhatsApp.
- [ ] Links de cada categoria abrem mensagem contextual.
- [ ] Formulário monta mensagem com nome, telefone, tipo de obra e lista de materiais.
- [ ] CTA final abre WhatsApp com mensagem de especialista.

## SEO

- [ ] `title` descreve marca e oferta.
- [ ] `description` existe e está objetiva.
- [ ] Existe apenas um `h1` por página.
- [ ] Hierarquia de `h2` e `h3` está consistente.
- [ ] `canonical`, `robots.txt` e `sitemap.xml` usam o domínio final.
- [ ] Open Graph e Twitter Cards existem nas páginas principais.
- [ ] JSON-LD da página inicial está válido.

## Segurança e deploy

- [ ] `.gitignore` bloqueia `node_modules`, `.env`, `dist`, `.vercel`, `auth.json`, tokens e chaves.
- [ ] `.vercelignore` evita enviar arquivos locais ou sensíveis para o deploy.
- [ ] `rg` não encontra tokens, chaves, senhas ou credenciais no projeto.
- [ ] `vercel.json` não expõe segredos e mantém apenas headers públicos.
