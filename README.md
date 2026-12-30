# App Template

Modelo inicial para novos aplicativos web progressivos (PWA), hospedados no GitHub Pages.

## Começando 

1. Crie um repositório a partir deste template usando **Use this template**.
2. Altere o nome e a descrição em `index.html` e `manifest.json`.
3. Personalize o conteúdo de `index.html`.
4. Implemente a funcionalidade do aplicativo em `app.js`.
5. Substitua `icon.svg` pelo ícone do projeto.
6. Se desejar, altere o campo `name` de `package.json` para um identificador npm exclusivo, em letras minúsculas.
7. Em **Settings → Pages**, selecione **GitHub Actions** como fonte de publicação.

O workflow publica automaticamente cada atualização enviada à branch `main`.

## Estrutura

- `index.html`: estrutura semântica da aplicação.
- `app.js`: ponto de entrada do JavaScript e registro do service worker.
- `manifest.json`: metadados usados na instalação como PWA.
- `icon.svg`: ícone inicial do aplicativo.
- `package.json`: dependências e comando de build.
- `workbox-config.cjs`: estratégias e regras de cache do Workbox.
- `scripts/prepare-build.cjs`: prepara os arquivos estáticos em `dist/`.
- `.github/workflows/deploy.yml`: build e publicação no GitHub Pages.

O diretório `dist/` e o arquivo `sw.js` são gerados durante o build; não precisam ser mantidos no repositório.

## Estilos

O template carrega o MVP.css diretamente do GitHub Pages:

`https://jerryl4b.github.io/mvp/mvp.css`

O atributo `color-mode="user"` permite que o tema claro/escuro acompanhe a preferência do sistema. Não é necessário criar um arquivo CSS local para começar.

O Workbox aplica `StaleWhileRevalidate` ao MVP.css: usa a cópia em cache imediatamente e verifica atualizações em segundo plano. A cópia offline só estará disponível depois que o CSS tiver sido carregado ao menos uma vez com conexão.

## Build local

Requer Node.js 22 ou superior.

```sh
npm install
npm run build
```

O comando gera a pasta `dist/`, pronta para publicação. O `npm install` cria o `package-lock.json`; mantenha esse arquivo versionado para fixar também as versões das dependências transitivas.

## Cache e funcionamento offline

O Workbox gera o Service Worker durante o build:

- **Precache:** armazena os arquivos estáticos do aplicativo durante a instalação/atualização.
- **Navegação:** usa `index.html` como fallback offline para rotas do aplicativo.
- **MVP.css:** usa `StaleWhileRevalidate` para atualizar o CSS externo sem bloquear a exibição da cópia armazenada.
- **Limpeza:** remove caches de precache obsoletos gerenciados pelo Workbox.

O identificador de cache é derivado de `GITHUB_REPOSITORY` durante a publicação, isolando os aplicativos mesmo quando compartilham o domínio `jerryl4b.github.io`. Em builds locais, usa o nome do pacote.

## Personalização do cache

Edite `workbox-config.cjs` para incluir recursos externos ou alterar estratégias. O Workbox oferece, entre outras, `CacheFirst`, `NetworkFirst` e `StaleWhileRevalidate`.

## Licença

Este template mantém a licença MIT do repositório.
