# 🎵 RIFA - Banda do Caximba

Plataforma online para compra de rifas da Banda do Caximba, desenvolvida com tecnologias modernas e arquitetura full-stack.

## 🚀 Tecnologias

### Frontend
- **React 18** + **TypeScript**
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- **Framer Motion** para animações
- **React Router** para navegação
- **React Hook Form** para formulários
- **Axios** para requisições HTTP

### Backend
- **NestJS** framework Node.js
- **Prisma** ORM para banco de dados
- **PostgreSQL** banco de dados (Neon)
- **JWT** para autenticação
- **Passport** para estratégias de auth
- **Swagger** para documentação da API

### Deploy
- **Vercel** para frontend
- **Railway/Render** para backend
- **Neon** para banco PostgreSQL

## 📁 Estrutura do Projeto

```
RIFA/
├── frontend/                 # Aplicação React
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # Serviços de API
│   │   └── styles/         # Estilos globais
│   ├── vercel.json         # Configuração Vercel
│   └── package.json
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── modules/        # Módulos da aplicação
│   │   ├── common/         # Configurações comuns
│   │   └── main.ts         # Entry point
│   ├── prisma/             # Schema e migrações
│   └── package.json
├── railway.json            # Configuração Railway
├── render.yaml             # Configuração Render
└── README.md
```

## 🎯 Funcionalidades

- ✅ **Compra de Rifas**: Formulário completo com validação
- ✅ **Múltiplos Métodos de Pagamento**: PIX, Cartão de Crédito/Débito
- ✅ **Sistema de Usuários**: Cadastro e autenticação
- ✅ **Painel Administrativo**: Gestão de rifas e pagamentos
- ✅ **API RESTful**: Documentada com Swagger
- ✅ **Responsivo**: Design mobile-first
- ✅ **Notificações por Email**: Confirmação automática com códigos das rifas

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- PostgreSQL (Neon)

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run start:dev
```

### Banco de Dados
```bash
cd backend
npx prisma generate
npx prisma db push
```

## 🌐 Deploy

### Frontend (Vercel)
1. Conecte o repositório ao Vercel
2. Configure `VITE_API_URL` com a URL do backend
3. Deploy automático

### Backend (Railway/Render)
1. Use os arquivos de configuração criados
2. Configure as variáveis de ambiente
3. Deploy automático via GitHub

## 📚 Documentação

- **API Docs**: `/api/docs` (Swagger)
- **Deploy Guide**: `frontend/DEPLOY_VERCEL.md`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é privado e pertence à Banda do Caximba.

## 👥 Equipe

- **Desenvolvedor**: Vitor Cerqueira
- **Projeto**: RIFA - Banda do Caximba

---

**🎉 Plataforma de rifas online da Banda do Caximba!**
