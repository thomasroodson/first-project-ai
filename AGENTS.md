# Orientações para agentes

## Contexto do projeto

- Site em português do Brasil, construído com Next.js, React e App Router.
- A aplicação é um jogo da memória com identidade visual em pixel art.
- A interface e a lógica usam JavaScript/JSX e estilos CSS.

## Convenções

- Siga as convenções do App Router e mantenha o idioma da interface como `pt-BR`.
- Prefira componentes de servidor. Use `"use client"` apenas nos componentes que precisem de estado, eventos ou APIs do navegador.
- Prefira APIs nativas e dependências existentes. Adicione uma dependência somente quando houver necessidade clara.
- Preserve acessibilidade, comportamento responsivo e consistência visual ao alterar a interface.
- Mantenha a documentação alinhada com mudanças duradouras na estrutura ou no uso do projeto.
- Execute verificações adequadas ao escopo da mudança e descreva com precisão o que foi ou não verificado.
