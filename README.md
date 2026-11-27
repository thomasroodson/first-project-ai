# Jogo da Memória — Turma da Mônica Toy

Meu primeiro projeto feito com ajuda de uma inteligência artificial no terminal, agora migrado para Next.js. Encontre os seis pares de personagens desenhados em pixel art.

## Executar

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). Para gerar e iniciar a versão de produção, use `npm run build` e depois `npm start`.

Para verificar o código com o ESLint, use `npm run lint`. O comando `npm run lint:fix` aplica as correções automáticas. Para formatar os arquivos com o Prettier, use `npm run format`.

O Husky dispara o lint-staged antes de cada commit. Nos arquivos preparados, o Prettier recusa formatação diferente da configurada e o ESLint recusa erros de lint.

## Tecnologias

- Next.js 16.2.12 com App Router
- React 19
- CSS e Canvas 2D

O tabuleiro é embaralhado a cada partida, e o layout se adapta a telas menores. Não há imagens externas. O ESLint entra como dependência de desenvolvimento, com a configuração recomendada do Next.js (`eslint-config-next/core-web-vitals`). O Prettier formata o código, e o `eslint-config-prettier` desliga as regras de estilo do ESLint que entrariam em conflito.
