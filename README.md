# Squishy World

Brinquedo digital gratuito de exploração livre, feito para crianças. Dez personagens originais, dez ações, deformação elástica por toque, upload de desenho e editor de desenho. O processamento ocorre no navegador, sem cadastro, publicidade ou APIs externas.

## Rodar localmente

Node.js 22 LTS recomendado.
```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

## Vercel

Importe o repositório no painel Vercel, selecione Vite e mantenha os comandos do arquivo vercel.json. Output Directory: dist. Não são necessárias variáveis de ambiente nem Docker.

## Arquitetura

React + Vite, Canvas 2D com deformação de malha localizada por molas amortecidas, Pointer Events e Web Audio API. Escolhemos Canvas nativo em vez de PixiJS para reduzir dependências e manter o processamento local. O efeito é 2.5D, não uma simulação física tridimensional. A remoção de fundo é heurística e funciona melhor em papel branco com traços bem definidos; pode ser desativada. A última criação pode ser salva e apagada explicitamente no aparelho via IndexedDB; não existe galeria persistente de múltiplas criações. PWA com cache local do aplicativo após a primeira visita completa. Sons sintetizados, sem arquivos externos.

## Privacidade

Imagens não são enviadas pelo aplicativo. Não existe login, analytics do aplicativo nem armazenamento remoto. O provedor de hospedagem pode manter logs técnicos de acesso. Evite usar fotos identificáveis de pessoas.

## Licença

MIT.
