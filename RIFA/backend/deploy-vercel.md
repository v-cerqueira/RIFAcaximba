# 🚀 Deploy Rápido no Vercel

## 📋 Passo a Passo

### 1. Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione o repositório `RIFAcaximba`

### 2. Configurar Variáveis de Ambiente

No painel do Vercel, vá em **Settings > Environment Variables** e adicione:

```bash
DATABASE_URL=postgres://neondb_owner:npg_4hzeRjgOX7nY@ep-orange-tooth-acd690un-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require
POSTGRES_URL=postgres://neondb_owner:npg_4hzeRjgOX7nY@ep-orange-tooth-acd690un-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=rifa_jwt_secret_key_2024_banda_caximba
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://rifa-frontend.vercel.app
NODE_ENV=production
```

### 3. Configurar Build

- **Framework Preset**: `Other`
- **Build Command**: `npm run vercel-build`
- **Output Directory**: `.vercel/output`
- **Install Command**: `npm install`

### 4. Deploy

1. Clique em "Deploy"
2. Aguarde o build completar
3. Verifique os logs se houver erros

## 🔧 Configurações Importantes

### Root Directory
Se o Vercel não detectar automaticamente, configure:
- **Root Directory**: `RIFA/backend`

### Build Settings
```json
{
  "buildCommand": "npm run vercel-build",
  "outputDirectory": ".vercel/output",
  "installCommand": "npm install"
}
```

## 🗄️ Banco de Dados Neon

✅ **Configurado e funcionando!**

- **Host**: `ep-orange-tooth-acd690un-pooler.sa-east-1.aws.neon.tech`
- **Database**: `neondb`
- **User**: `neondb_owner`
- **SSL**: Habilitado

## 📱 URLs da API

Após o deploy, sua API estará em:

- **Base URL**: `https://seu-projeto.vercel.app/api`
- **Swagger Docs**: `https://seu-projeto.vercel.app/api/docs`
- **Health Check**: `https://seu-projeto.vercel.app/api/health`

## 🔍 Troubleshooting

### Erro de Build
```bash
# Verifique se todas as dependências estão instaladas
npm install

# Teste o build localmente
npm run vercel-build
```

### Erro de Banco
- Verifique se `DATABASE_URL` está configurada
- Confirme se o Neon está acessível
- Teste a conexão localmente

### Erro de CORS
- Verifique se `FRONTEND_URL` está configurada
- Confirme se o frontend está no mesmo domínio

## 🚀 Deploy Automático

Após a configuração inicial:
1. Faça push para o GitHub
2. O Vercel fará deploy automático
3. Cada commit gera uma nova versão

## 📞 Suporte

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Neon Docs**: [neon.tech/docs](https://neon.tech/docs)
- **NestJS Docs**: [nestjs.com](https://nestjs.com/)
