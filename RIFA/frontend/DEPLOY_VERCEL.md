# 🚀 Deploy no Vercel - Projeto RIFA

Este guia te ajudará a fazer o deploy do frontend no Vercel e configurar o backend para produção.

## 📋 Pré-requisitos

- [x] Conta no Vercel (gratuita)
- [x] Projeto no GitHub
- [x] Backend configurado e funcionando
- [x] Banco PostgreSQL configurado (Neon)

## 🔧 Configuração do Frontend

### 1. Arquivos de Configuração

O projeto já está configurado com:
- ✅ `vercel.json` - Configuração do Vercel
- ✅ `src/services/api.ts` - Serviço de API configurável
- ✅ `src/services/raffles.ts` - Serviço de rifas
- ✅ `env.production.example` - Exemplo de variáveis de ambiente

### 2. Variáveis de Ambiente

No Vercel, configure as seguintes variáveis:

```bash
VITE_API_URL=https://seu-backend-url.railway.app/api
VITE_APP_NAME="RIFA - Banda do Caximba"
VITE_APP_VERSION="1.0.0"
```

## 🚀 Deploy no Vercel

### Opção 1: Deploy via GitHub (Recomendado)

1. **Conecte o GitHub ao Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Faça login com sua conta GitHub
   - Clique em "New Project"

2. **Importe o repositório:**
   - Selecione o repositório `RIFA`
   - O Vercel detectará automaticamente que é um projeto Vite

3. **Configure o projeto:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. **Configure as variáveis de ambiente:**
   - Clique em "Environment Variables"
   - Adicione `VITE_API_URL` com a URL do seu backend

5. **Deploy:**
   - Clique em "Deploy"
   - Aguarde o build e deploy

### Opção 2: Deploy via Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login no Vercel
vercel login

# Deploy
vercel --prod
```

## 🔗 Configuração do Backend

### 1. Deploy do Backend

Recomendamos usar **Railway** ou **Render**:

#### Railway (Recomendado)
- Conecte seu GitHub
- Selecione o repositório
- Configure as variáveis de ambiente
- Deploy automático

#### Render
- Conecte seu GitHub
- Configure como "Web Service"
- Build Command: `npm run build`
- Start Command: `npm run start:prod`

### 2. Variáveis de Ambiente do Backend

```bash
DATABASE_URL="postgresql://neondb_owner:npg_Fyfp9Sbu4iVG@ep-bitter-hat-ac9es4s0-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
JWT_SECRET="sua-chave-jwt-super-secreta"
JWT_EXPIRES_IN="7d"
NODE_ENV="production"
FRONTEND_URL="https://seu-dominio.vercel.app"
```

### 3. CORS Configuration

O backend já está configurado para aceitar requisições do frontend. Certifique-se de que `FRONTEND_URL` aponte para o domínio correto do Vercel.

## 🌐 Domínios e URLs

### URLs de Produção
- **Frontend:** `https://seu-projeto.vercel.app`
- **Backend:** `https://seu-backend.railway.app`
- **API:** `https://seu-backend.railway.app/api`

### URLs de Desenvolvimento
- **Frontend:** `http://localhost:3000`
- **Backend:** `http://localhost:3001`
- **API:** `http://localhost:3001/api`

## 🔄 Deploy Automático

### GitHub Actions (Opcional)

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🧪 Testando o Deploy

1. **Teste o Frontend:**
   - Acesse a URL do Vercel
   - Verifique se todas as páginas carregam
   - Teste o formulário de compra

2. **Teste a API:**
   - Acesse `https://seu-backend.railway.app/api/docs`
   - Teste os endpoints principais

3. **Teste a Integração:**
   - Tente criar uma rifa
   - Verifique se a comunicação com o backend funciona

## 🐛 Troubleshooting

### Problemas Comuns

1. **Build falha no Vercel:**
   - Verifique se todas as dependências estão em `package.json`
   - Confirme se o Node.js versão está correta

2. **API não responde:**
   - Verifique se `VITE_API_URL` está configurada corretamente
   - Confirme se o backend está rodando
   - Verifique os logs do backend

3. **CORS errors:**
   - Confirme se `FRONTEND_URL` está correto no backend
   - Verifique se o CORS está configurado

### Logs e Debug

- **Vercel:** Dashboard do projeto → Functions → Logs
- **Railway:** Dashboard → Deployments → Logs
- **Render:** Dashboard → Services → Logs

## 📱 PWA e Otimizações

### Vite PWA Plugin (Opcional)

```bash
npm install vite-plugin-pwa -D
```

Configure no `vite.config.ts` para transformar em PWA.

### Performance

- ✅ Lazy loading das rotas
- ✅ Otimização de imagens
- ✅ Code splitting automático
- ✅ Service Worker para cache

## 🎯 Próximos Passos

1. ✅ Deploy do frontend no Vercel
2. ✅ Deploy do backend no Railway/Render
3. ✅ Configuração das variáveis de ambiente
4. ✅ Teste da integração completa
5. 🔄 Configuração de domínio customizado (opcional)
6. 🔄 Monitoramento e analytics
7. 🔄 CI/CD pipeline completo

## 📞 Suporte

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Railway Docs:** [docs.railway.app](https://docs.railway.app)
- **Render Docs:** [render.com/docs](https://render.com/docs)

---

**🎉 Parabéns! Seu projeto RIFA está pronto para produção!**
