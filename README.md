# Vértice Consultoria

Site de consultoria empresarial em São Paulo com serviços, diferenciais e depoimentos.

## Como explorar

Percorra as áreas de atuação, leia os depoimentos e abra a seção de contato. O menu liga as seções da mesma página.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/Services.tsx`](src/components/Services.tsx)
- [Dependências e comandos](package.json)

Para adaptar a oferta, atualize os serviços e confira os links no cabeçalho e no rodapé. Revise os dados comerciais em Contact.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
