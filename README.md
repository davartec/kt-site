# kt-site

Site público da KT Tecnologias (KT TECNOLOGIAS LTDA, São Paulo). Landing em Next.js, exportada como HTML estático, em português, sem login, formulário, cookie ou analytics.

O endereço é [kttech.io](https://kttech.io/). O export usa caminhos a partir da raiz do domínio (`/_next`, `/video`), então o artefato publicado é o de `https://kttech.io/`, não o de um subcaminho `github.io/kt-site`.

## Rodar localmente

O Next.js 16 precisa de Node.js 20.9 ou mais novo. O workflow de publicação usa Node 22.

```bash
cd site
npm ci
npm run dev
```

Abra http://localhost:3000.

Para gerar o mesmo artefato que o GitHub Pages publica:

```bash
cd site
npm ci
npm run lint
npm run build
```

O build grava o site em `site/out` (`site/out/index.html`). Para abrir essa pasta:

```bash
cd site/out
python3 -m http.server 8080
```

Abra http://localhost:8080. `npm start` não serve esse export: com `output: 'export'` não há servidor Next em produção.

## Publicar

O workflow `.github/workflows/pages.yml` instala as dependências, roda `npm run build` em `site/` e envia `site/out` para o GitHub Pages.

- Push na `main` e `workflow_dispatch` publicam.
- Pull request só roda o build, sem publicar.

1. No repositório, em **Settings → Pages**, a origem precisa ser **GitHub Actions**. Isso se faz uma vez.
2. O merge na `main` dispara o workflow.
3. O domínio está em `site/public/CNAME` (`kttech.io`) e nas configurações do Pages. O HTTPS fica enforced nessas configurações. No DNS, aponte o domínio como o GitHub mostrar em Settings → Pages.
4. Canonical, Open Graph, `sitemap.xml` e `robots.txt` usam `https://kttech.io/`. Se o endereço público mudar, troque esse valor em `site/src/app/layout.tsx`, `site/public/robots.txt`, `site/public/sitemap.xml` e o domínio em `site/public/CNAME`.

O e-mail de contato é `contato@kttech.io`.
