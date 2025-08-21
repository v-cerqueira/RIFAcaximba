# 🚀 Deploy do Backend no Vercel

Este guia explica como fazer o deploy do backend NestJS no Vercel.

## 📋 Pré-requisitos

1. Conta no [Vercel](https://vercel.com)
2. Projeto conectado ao GitHub
3. Banco de dados PostgreSQL configurado

## 🔧 Configuração

### 1. Variáveis de Ambiente

Configure as seguintes variáveis no Vercel:

```bash
DATABASE_URL=postgresql://username:password@host:port/database
FRONTEND_URL=https://seu-frontend.vercel.app
JWT_SECRET=sua_chave_jwt_secreta
NODE_ENV=production
```

### 2. Estrutura de Arquivos

```
backend/
├── api/
│   └── index.ts          # Entry point para Vercel
├── src/                  # Código fonte NestJS
├── prisma/
│   ├── schema.prisma     # Schema principal
│   └── vercel.prisma     # Schema para Vercel
├── vercel.json           # Configuração Vercel
├── .vercelignore         # Arquivos ignorados
└── vercel-build.sh       # Script de build
```

## 🚀 Deploy

### Opção 1: Deploy Automático (Recomendado)

1. Conecte seu repositório GitHub ao Vercel
2. Configure as variáveis de ambiente
3. O Vercel fará deploy automático a cada push

### Opção 2: Deploy Manual

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login no Vercel
vercel login

# Deploy
vercel --prod
```

## ⚙️ Build

O Vercel usa o script `vercel-build` definido no `package.json`:

```json
{
  "scripts": {
    "vercel-build": "npm run build:vercel"
  }
}
```

## 🗄️ Banco de Dados

### Opções Recomendadas:

1. **Vercel Postgres** (Integrado)
2. **Neon** (PostgreSQL serverless)
3. **Supabase** (PostgreSQL + extras)
4. **Railway** (PostgreSQL)

### Configuração do Prisma:

```bash
# Gerar cliente Prisma
npx prisma generate

# Aplicar migrações (se necessário)
npx prisma db push
```

## 🔍 Troubleshooting

### Erro: "Prisma Client not found"

```bash
# Adicione ao package.json
{
  "dependencies": {
    "@prisma/client": "^5.3.1"
  }
}
```

### Erro: "Database connection failed"

- Verifique a `DATABASE_URL`
- Confirme se o banco está acessível
- Verifique as configurações de firewall

### Erro: "Build failed"

- Verifique os logs no Vercel
- Confirme se todas as dependências estão instaladas
- Verifique se o TypeScript está configurado corretamente

## 📱 Endpoints

Após o deploy, sua API estará disponível em:

- **API Base**: `https://seu-projeto.vercel.app/api`
- **Swagger Docs**: `https://seu-projeto.vercel.app/api/docs`
- **Health Check**: `https://seu-projeto.vercel.app/api/health`

## 🔄 Atualizações

Para atualizar o backend:

1. Faça as alterações no código
2. Commit e push para o GitHub
3. O Vercel fará deploy automático
4. Ou use `vercel --prod` para deploy manual

## 📚 Recursos Úteis

- [Vercel Documentation](https://vercel.com/docs)
- [NestJS Documentation](https://nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Vercel + Prisma Guide](https://vercel.com/guides/deploying-prisma-with-vercel)
