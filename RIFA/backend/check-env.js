const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando configurações do ambiente...\n');

// Verificar se o arquivo .env existe
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.error('❌ Arquivo .env não encontrado!');
  console.error('📝 Crie o arquivo .env na pasta backend com o seguinte conteúdo:\n');
  console.log(`# Database Configuration (MongoDB)
MONGODB_URI=mongodb+srv://vcerqueiraads:SUA_SENHA_AQUI@rifa.tmxah7o.mongodb.net/rifa?retryWrites=true&w=majority&appName=Rifa

# JWT Configuration
JWT_SECRET=rifa-banda-caximba-2025-super-secret-key

# InfinitePay Configuration
INFINITEPAY_PUBLIC_KEY=dvowxzym
INFINITEPAY_PRIVATE_KEY=de6f2b43-62ab-4fd3-8ec5-dfd04b173a2e
INFINITEPAY_WEBHOOK_SECRET=your_webhook_secret_here

# URLs
BACKEND_URL=http://localhost:3001
FRONTEND_URL=http://localhost:5173`);
  console.log('\n🔧 Substitua SUA_SENHA_AQUI pela senha real do seu banco MongoDB');
  process.exit(1);
}

// Ler e verificar o arquivo .env
const envContent = fs.readFileSync(envPath, 'utf8');
const lines = envContent.split('\n');

console.log('📋 Variáveis de ambiente encontradas:\n');

let hasMongoDB = false;
let hasJWT = false;
let hasInfinitePay = false;

lines.forEach((line, index) => {
  if (line.trim() && !line.startsWith('#')) {
    const [key, value] = line.split('=');
    if (key && value) {
      if (key === 'MONGODB_URI') {
        hasMongoDB = true;
        if (value.includes('<db_password>')) {
          console.log(`❌ ${key}: ${value} (⚠️  Senha não configurada)`);
        } else {
          console.log(`✅ ${key}: ${value.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')}`);
        }
      } else if (key === 'JWT_SECRET') {
        hasJWT = true;
        if (value.includes('your-super-secret-jwt-key-here')) {
          console.log(`⚠️  ${key}: ${value} (⚠️  Chave padrão - altere para produção)`);
        } else {
          console.log(`✅ ${key}: ${value.substring(0, 10)}...`);
        }
      } else if (key === 'INFINITEPAY_PUBLIC_KEY') {
        hasInfinitePay = true;
        console.log(`✅ ${key}: ${value}`);
      } else if (key === 'INFINITEPAY_PRIVATE_KEY') {
        console.log(`✅ ${key}: ${value.substring(0, 8)}...`);
      } else {
        console.log(`ℹ️  ${key}: ${value}`);
      }
    }
  }
});

console.log('\n📊 Resumo da verificação:');
if (hasMongoDB) {
  console.log('✅ MONGODB_URI configurada');
} else {
  console.log('❌ MONGODB_URI não encontrada');
}

if (hasJWT) {
  console.log('✅ JWT_SECRET configurada');
} else {
  console.log('❌ JWT_SECRET não encontrada');
}

if (hasInfinitePay) {
  console.log('✅ InfinitePay configurado');
} else {
  console.log('❌ InfinitePay não configurado');
}

if (hasMongoDB && hasJWT && hasInfinitePay) {
  console.log('\n🎉 Todas as variáveis obrigatórias estão configuradas!');
  console.log('🚀 Você pode rodar o backend agora.');
} else {
  console.log('\n⚠️  Algumas variáveis obrigatórias estão faltando.');
  console.log('🔧 Configure-as antes de rodar o backend.');
}
