# Walter Vendedor Memorável — Landing Page

Projeto **Vite + React + TypeScript** pronto para deploy na Vercel.

## 🚀 Deploy na Vercel

### Opção 1 — Via Vercel CLI (recomendado para primeira vez)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Opção 2 — Via GitHub (deploy automático)

1. Faça push do projeto para um repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em **"Add New Project"**
3. Importe o repositório do GitHub
4. A Vercel detecta automaticamente que é Vite — clique em **Deploy**
5. Pronto! Cada push na branch `main` gera um novo deploy automático.

### Configurações do projeto (já definidas em `vercel.json`)

| Campo | Valor |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

## 🛠️ Desenvolvimento local

```bash
npm install
npm run dev
```

## 📦 Build de produção

```bash
npm run build
npm run preview  # visualiza o build localmente
```
