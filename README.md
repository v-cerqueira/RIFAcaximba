<<<<<<< HEAD
# 🎵 Rifa Banda do Caximba - Corpo Coreográfico

Plataforma web completa para venda de rifas online da Banda Musical do Caximba, desenvolvida com tecnologias modernas e design futurista.

## ✨ Características

- **Design Futurista**: Interface moderna com animações e efeitos visuais
- **Responsivo**: Funciona perfeitamente em todos os dispositivos
- **Seguro**: Sistema de pagamento integrado com InfinitePay
- **Administrativo**: Painel completo para gestão de vendas
- **Escalável**: Arquitetura preparada para crescimento

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **TailwindCSS** para estilização
- **Framer Motion** para animações
- **React Hook Form** para formulários
- **React Router** para navegação
- **Zustand** para estado global

### Backend
- **NestJS** com TypeScript
- **PostgreSQL** como banco de dados
- **Prisma** como ORM
- **JWT** para autenticação
- **Swagger** para documentação da API
- **Passport** para estratégias de auth

### Integrações
- **InfinitePay** para processamento de pagamentos
- **PIX**, **Cartão de Crédito** e **Débito**

## 📁 Estrutura do Projeto

```
RIFA/
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── hooks/          # Custom hooks
│   │   ├── store/          # Estado global
│   │   ├── services/       # Chamadas para API
│   │   └── styles/         # Estilos globais
│   └── package.json
├── backend/                 # Node.js + NestJS
│   ├── src/
│   │   ├── modules/        # Módulos da aplicação
│   │   ├── common/         # Serviços compartilhados
│   │   └── main.ts         # Entry point
│   ├── prisma/             # Schema e migrations
│   └── package.json
└── README.md
```

## 🛠️ Instalação e Configuração

### Pré-requisitos
- Node.js 18+
- PostgreSQL 12+
- npm ou yarn

### 1. Clone o repositório
```bash
git clone <repository-url>
cd RIFA
```

### 2. Configure o Backend
```bash
cd backend
npm install

# Configure as variáveis de ambiente
cp env.example .env
# Edite o arquivo .env com suas configurações

# Configure o banco de dados
npm run db:generate
npm run db:push

# Inicie o servidor
npm run start:dev
```

### 3. Configure o Frontend
```bash
cd frontend
npm install

# Configure as variáveis de ambiente
cp env.example .env
# Edite o arquivo .env com suas configurações

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🔧 Configuração das Variáveis de Ambiente

### Backend (.env)
```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/rifa_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_EXPIRES_IN="7d"

# InfinitePay
INFINITEPAY_API_KEY="your-infinite-pay-api-key"
INFINITEPAY_SECRET_KEY="your-infinite-pay-secret-key"
INFINITEPAY_WEBHOOK_SECRET="your-webhook-secret"

# App
APP_PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### Frontend (.env)
```bash
# API
VITE_API_URL="http://localhost:3001/api"
VITE_APP_NAME="Rifa Banda do Caximba"
VITE_INFINITEPAY_PUBLIC_KEY="your-public-key"
```

## 📱 Funcionalidades

### Para Compradores
- ✅ Visualização da causa e projeto
- ✅ Seleção de quantidade de rifas
- ✅ Formulário de dados pessoais
- ✅ Múltiplas formas de pagamento
- ✅ Confirmação imediata
- ✅ Números únicos da sorte
- ✅ E-mail de confirmação

### Para Administradores
- ✅ Login seguro
- ✅ Dashboard de vendas
- ✅ Relatórios de receita
- ✅ Gestão de rifas
- ✅ Filtros e busca
- ✅ Exportação de dados

## 🎨 Design System

### Cores
- **Verde**: #22C55E (Banda do Caximba)
- **Vermelho**: #EF4444 (Banda do Caximba)
- **Dourado**: #F59E0B (Destaque e CTA)
- **Branco**: #FFFFFF (Fundo e texto)

### Tipografia
- **Títulos**: Playfair Display (elegante e sofisticada)
- **Corpo**: Inter (moderna e legível)

### Animações
- **Framer Motion** para transições suaves
- **Hover effects** interativos
- **Loading states** informativos
- **Micro-interações** para melhor UX

## 🔐 Segurança

- **JWT** para autenticação
- **Validação** de dados em todas as entradas
- **CORS** configurado adequadamente
- **Rate limiting** para proteção contra spam
- **HTTPS** obrigatório em produção

## 📊 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login de administrador
- `POST /api/auth/register` - Registro de administrador
- `GET /api/auth/profile` - Perfil do usuário logado

### Rifas
- `POST /api/raffles` - Criar nova rifa
- `GET /api/raffles` - Listar todas as rifas (admin)
- `GET /api/raffles/:id` - Buscar rifa específica
- `DELETE /api/raffles/:id` - Deletar rifa (admin)

### Pagamentos
- `GET /api/payments` - Listar pagamentos (admin)
- `POST /api/webhooks/payment` - Webhook da InfinitePay

### Relatórios
- `GET /api/raffles/stats/summary` - Estatísticas gerais

## 🚀 Deploy

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

### Backend (Railway)
```bash
cd backend
railway login
railway init
railway up
```

### Banco de Dados
- **Railway** (recomendado)
- **Heroku Postgres**
- **Supabase**

## 📈 Roadmap

### Fase 1 ✅
- [x] Sistema básico de rifas
- [x] Autenticação de administradores
- [x] Dashboard administrativo
- [x] Integração com InfinitePay

### Fase 2 🚧
- [ ] Sistema de sorteios automáticos
- [ ] Múltiplas campanhas
- [ ] Notificações por e-mail
- [ ] Relatórios avançados

### Fase 3 📋
- [ ] App mobile
- [ ] Sistema de afiliados
- [ ] Integração com redes sociais
- [ ] Analytics avançado

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

- **Banda do Caximba**: contato@bandadocaximba.com
- **Endereço**: Colégio Estadual Prof Maria Gai Grendel - Estr. Delegado Bruno de Almeida, 9001 - Caximba, Curitiba - PR, 81490-000
- **Instagram**: [@bandamusicaldocaximba](https://www.instagram.com/bandamusicaldocaximba/)
- **YouTube**: [@vimenro](https://www.youtube.com/@vimenro)
- **Desenvolvedor**: [Seu Nome] - [seu@email.com]

## 🙏 Agradecimentos

- Banda Musical do Caximba pela confiança
- Comunidade de desenvolvedores NestJS
- Equipe do TailwindCSS
- Todos os contribuidores do projeto

---

**Desenvolvido com ❤️ para a cultura musical brasileira**
=======
# RIFAcaximba
>>>>>>> e0a397837f3e2b67d9eea2694b34ad0b5710387f
