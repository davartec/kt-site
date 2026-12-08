# kt-site

Landing page pública da KT Tecnologias (KT TECNOLOGIAS LTDA, São Paulo). HTML e CSS estáticos, servidos por nginx. O domínio previsto é [kttech.pro](https://kttech.pro).

Não há login, formulário, cookie, analytics nem pedido a fonte de terceiros. Instrument Serif e Inter estão no repositório, sob a SIL Open Font License (`site/fonts/`).

## Rodar localmente

Sem Docker, a partir da pasta do site:

```bash
cd site
python3 -m http.server 8080
```

Abra http://localhost:8080. Esse modo não passa pelo nginx e não usa `$PORT`.

Com Docker, do mesmo jeito que a imagem sobe na Railway:

```bash
docker build -t kt-site .
docker run --rm -p 8080:8080 -e PORT=8080 kt-site
```

- Site: http://localhost:8080
- Saúde: http://localhost:8080/healthz (responde `ok`)

A imagem escuta em `0.0.0.0:$PORT`. Sem a variável, o padrão do Dockerfile é `8080`.

## Subir na Railway

O deploy não foi feito daqui. O repositório só deixa o serviço pronto.

1. **New Project** e **Deploy from GitHub repo**, neste repositório. A Railway detecta o `Dockerfile`.
2. Não crie `PORT`. A plataforma define a porta, e o container escuta nela.
3. Em **Settings**, healthcheck path `/healthz`.
4. Em **Networking**, **Generate Domain**. Para o domínio final, aponte `kttech.pro` nesse serviço.
5. Não há banco, segredo nem etapa de build de frontend.

### `railway.toml`

O arquivo declara o Dockerfile e o healthcheck `/healthz`. A Railway descontinuou Config as Code (`railway.toml` / `railway.json`): um serviço novo pode não aplicar o arquivo, e o corte para serviços que já o usam é 2027-01-01. O que o deploy precisa está no `Dockerfile`. Se o serviço ainda ler o toml na raiz, o healthcheck é o mesmo.

## Trocar o e-mail

O contato publicado é `contato@kttech.io`. É um placeholder, fácil de achar: está na seção Contato, no rodapé e nos `mailto:` de `site/index.html`. Troque pelo endereço definitivo antes de divulgar o site.

## Textos

A página está em português do Brasil, no tom da opção Cobalto do guia de marca. Vale uma leitura humana antes de publicar: o que a KT faz, para quem, e a frase de que a KT não é uma instituição de pagamento.
