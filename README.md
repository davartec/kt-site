# kt-site

Site público da KT Tecnologias (KT TECNOLOGIAS LTDA, São Paulo). Uma página estática, em português, sem login, formulário, cookie ou analytics.

O endereço é [kttech.io](https://kttech.io/). CSS, fontes e ícones usam caminho relativo, então a mesma pasta também abre em `https://davartec.github.io/kt-site/` enquanto o DNS do domínio não propaga.

## Rodar localmente

Na pasta do site:

```bash
cd site
python3 -m http.server 8080
```

Abra http://localhost:8080.

Com Docker, a partir da raiz do repositório:

```bash
docker build -t kt-site .
docker run --rm -p 8080:8080 -e PORT=8080 kt-site
```

O container escuta em `$PORT` (padrão 8080). http://localhost:8080/healthz responde `ok`.

## Publicar

O workflow `.github/workflows/pages.yml` publica a pasta `site/` no GitHub Pages a cada push na `main`.

1. No repositório, em **Settings → Pages**, a origem precisa ser **GitHub Actions**. Isso se faz uma vez.
2. O merge na `main` dispara o workflow.
3. O domínio está em `site/CNAME` (`kttech.io`). No DNS, aponte o domínio como o GitHub mostrar em Settings → Pages depois do primeiro deploy.
4. Até o DNS propagar, o site continua em `https://davartec.github.io/kt-site/`.

Canonical, Open Graph, `sitemap.xml` e `robots.txt` usam `https://kttech.io/`. Se o endereço público mudar, troque esse valor nesses arquivos e o domínio em `site/CNAME`.

O e-mail de contato é `contato@kttech.io`, nos `mailto:` de `site/index.html`.
