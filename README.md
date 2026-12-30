# App Template

Modelo inicial para novos aplicativos web progressivos (PWA), hospedados no GitHub Pages.

## Começando

1. Crie um repositório a partir deste template usando **Use this template**.
2. Altere o nome e a descrição em `index.html` e `manifest.json`.
3. Personalize o conteúdo de `index.html`.
4. Implemente a funcionalidade do aplicativo em `app.js`.
5. Substitua `icon.svg` pelo ícone do projeto.
6. Habilite o GitHub Pages nas configurações do novo repositório.

## Estrutura

- `index.html`: estrutura semântica da aplicação.
- `app.js`: ponto de entrada do JavaScript e registro do service worker.
- `manifest.json`: metadados usados na instalação como PWA.
- `sw.js`: cache básico do app shell e fallback offline.
- `icon.svg`: ícone inicial do aplicativo.

## Estilos

O template carrega o MVP.css diretamente do GitHub Pages:

`https://jerryl4b.github.io/mvp/mvp.css`

O atributo `color-mode="user"` permite que o tema claro/escuro acompanhe a preferência do sistema. Não é necessário criar um arquivo CSS local para começar.

## Funcionamento offline

Depois do primeiro acesso com conexão, o service worker armazena a estrutura básica do aplicativo (HTML, JavaScript, manifesto e ícone). Quando há conexão, as páginas são buscadas na rede e atualizadas no cache; sem conexão, o app shell armazenado é usado como alternativa.

A folha de estilos é servida pelo projeto separado `mvp`, fora do escopo do service worker deste aplicativo. O navegador pode mantê-la no cache HTTP, mas o service worker do app não consegue garantir sua disponibilidade offline.

## Atualizações

O navegador verifica atualizações do service worker ao abrir o aplicativo. O cache do app shell é atualizado conforme os recursos são solicitados, sem precisar alterar manualmente um número de versão a cada edição.

## Licença

Este template mantém a licença MIT do repositório.
