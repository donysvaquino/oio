# OIO

Site do projeto OIO, desenvolvido com React, React Router e Vite.

## Executar localmente

```bash
npm install
npm run dev
```

## Verificar e compilar

```bash
npm run lint
npm run build
```

O build gera os arquivos prontos para publicação na pasta `dist/`. Essa pasta é gerada automaticamente e não precisa entrar no Git.

## Publicar na Vercel

Importe este repositório na Vercel. Use o preset **Vite**, o comando de build `npm run build` e a pasta de saída `dist` (normalmente detectados automaticamente). O arquivo `vercel.json` mantém as rotas `/funcionalidades` e `/dados` acessíveis também quando abertas diretamente ou atualizadas no navegador.

## Ajustes restantes

Consulte `ACESSIBILIDADE_PENDENTE.md` para a revisão de conteúdo, mídia e acessibilidade antes da publicação definitiva. O formulário de contato usa o FormSubmit para entregar mensagens a `oiosensorial@gmail.com` e informa a URL `https://oiosensorial.vercel.app/#contato`. O teste no domínio oficial ainda retornou `needs Activation`: abra o e-mail de ativação enviado pelo FormSubmit para essa caixa e confirme o formulário antes de testar a entrega. O serviço processa os dados enviados pelos visitantes.

Os perfis da equipe ficam em `src/components/Team.jsx`. Os perfis de Instagram estão cadastrados; as fotos ainda não foram fornecidas e os textos pessoais estão temporariamente em lorem ipsum, conforme combinado com a equipe.
