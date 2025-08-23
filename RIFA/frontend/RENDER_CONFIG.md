# 🎨 Configurar Frontend para Backend do Render

## 🔗 URL do Backend
**Backend Render:** https://rifa-backend-g4ct.onrender.com

## 📝 Configuração do Frontend

### 1. Criar arquivo `.env` na pasta `frontend/`:
```env
# URL da API Backend (Render)
VITE_API_URL=https://rifa-backend-g4ct.onrender.com/api

# Outras variáveis de ambiente
VITE_APP_NAME=RIFA - Banda do Caximba
VITE_APP_VERSION=1.0.0
```

### 2. Verificar arquivo `src/services/api.ts`:
```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
```

## 🚀 Deploy do Frontend

### Opção 1: Vercel (Recomendado)
1. Conectar repositório do frontend
2. Configurar variáveis de ambiente
3. Deploy automático

### Opção 2: Render
1. Criar novo Web Service
2. Build Command: `npm run build`
3. Publish Directory: `dist`

### Opção 3: Netlify
1. Conectar repositório
2. Build Command: `npm run build`
3. Publish Directory: `dist`

## 🔍 Testes

### 1. Health Check:
```bash
curl https://rifa-backend-g4ct.onrender.com/api/health
```

### 2. API Docs:
```
https://rifa-backend-g4ct.onrender.com/api/docs
```

### 3. Frontend:
- Testar login admin
- Testar criação de rifas
- Testar pagamentos

## ⚠️ Importante

- **CORS:** Backend já configurado para aceitar frontend
- **Variáveis:** Sempre usar `VITE_` para variáveis do frontend
- **HTTPS:** Render usa HTTPS automaticamente
- **Timeout:** Configurado para 10 segundos

## 📊 Status

- [x] Backend funcionando no Render
- [x] Health check respondendo
- [x] API online
- [ ] Frontend configurado
- [ ] Deploy do frontend
- [ ] Testes de integração
