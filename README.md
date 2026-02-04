# Micro Frontends com React + Next.js + Webpack Module Federation

Este monorepo contém três aplicações:

- container (porta 3000)
- cardapio (porta 3001)
- pedidos (porta 3002)

O container importa os micros `cardapio` (expondo `./Menu`) e `pedidos` (expondo `./Order`) via Module Federation.

## Como rodar

Em três terminais separados, na raiz de cada app:

1. Instalar dependências (uma vez por app):
   - container:
     - `npm install` (no diretório `container`)
   - cardapio:
     - `npm install` (no diretório `cardapio`)
   - pedidos:
     - `npm install` (no diretório `pedidos`)

2. Subir os micros (a ordem importa para o container resolver os remotes):
   - `cd cardapio` → `npm run dev` (http://localhost:3001)
   - `cd pedidos` → `npm run dev` (http://localhost:3002)
   - `cd container` → `npm run dev` (http://localhost:3000)

> Observações:
> - Se a porta 3000 estiver ocupada, rode o container em outra porta (ex.: 3003):
>   `npx cross-env NEXT_PRIVATE_LOCAL_WEBPACK=true next dev -p 3003`
> - CORS já está habilitado nos dev servers de `cardapio` e `pedidos`.
> - O Container carrega os remotes apenas no cliente (CSR) para manter a página leve.

## Comunicação entre micros

A comunicação é feita via eventos globais no `window`:

- O micro `cardapio` renderiza um componente `Menu` com lista de produtos. Ao clicar em "Adicionar", ele dispara um evento com um objeto do produto:
  ```js
  const produto = { nome: 'Pizza', emoji: '🍕' };
  window.dispatchEvent(new CustomEvent('adicionarAoCarrinho', { detail: produto }));
  ```
- O micro `pedidos` expõe o componente `Order`, que escuta o evento e atualiza a lista localmente:
  ```js
  useEffect(() => {
    const handler = (e) => {
      const p = e?.detail; // { nome, emoji }
      if (!p) return;
      setItens((prev) => [...prev, p]);
    };
    window.addEventListener('adicionarAoCarrinho', handler);
    return () => window.removeEventListener('adicionarAoCarrinho', handler);
  }, []);
  ```

## Estrutura

- cardapio
  - `webpack.config.js`: configura Module Federation e expõe `./Menu` → `src/componets/cardapio.jsx`
  - `src/componets/cardapio.jsx`: lista de pratos e `dispatchEvent`
- pedidos
  - `webpack.config.js`: configura Module Federation e expõe `./Order` → `src/components/Order.jsx`
  - `src/components/Order.jsx`: escuta o evento e lista itens (com botão de remover)
- container
  - `next.config.mjs`: define remotes `cardapio` e `pedidos`, compartilhando `react`/`react-dom`
  - `src/pages/index.js`: importa dinamicamente `cardapio/Menu` e `pedidos/Order` com `next/dynamic` e `ssr: false`

## Decisões e boas práticas aplicadas

- Componentes simples e reutilizáveis por micro
- Integração via Module Federation (Webpack nos remotes, Next.js no container)
- Compartilhamento de `react` e `react-dom` como singletons
- Importação dinâmica no Container com SSR desativado (CSR)

## Limitações e próximos passos

- Eventos globais são simples para demos; em projetos maiores, considere um barramento de eventos, store externa ou contratos via APIs.
- Adicionar testes de integração entre micros.
- Pipeline de CI/CD para publicar os remotes separadamente.
