# 🚀 Teste Rápido - Serviço de Email

Este guia te ajudará a testar rapidamente se o serviço de email está funcionando.

## 📋 Pré-requisitos

1. **Configurar arquivo .env**
   ```bash
   # Renomeie o arquivo config.env para .env
   mv config.env .env
   ```

2. **Verificar se as credenciais estão corretas**
   ```bash
   SMTP_USER=caximbarifa@gmail.com
   SMTP_PASS=Pedini01+
   ```

## 🧪 Testando o Serviço

### 1. Iniciar o Backend
```bash
npm run start:dev
```

### 2. Fazer Login como Admin
```bash
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "user_caximba01@rifa.com",
  "password": "Caximba@7421"
}
```

### 3. Testar o Serviço de Email
```bash
POST http://localhost:3001/api/payments/test-email
Authorization: Bearer <token-do-login>
```

### 4. Verificar Logs
O backend deve mostrar:
```
[EmailService] Conexão com servidor de email verificada com sucesso
[EmailService] Email de aprovação enviado para teste@exemplo.com: <message-id>
[PaymentsService] Serviço de email funcionando corretamente
```

## ✅ O que Deve Acontecer

1. **Conexão SMTP**: Sucesso
2. **Email de Teste**: Enviado para teste@exemplo.com
3. **Resposta da API**: Sucesso com detalhes do teste

## ❌ Possíveis Problemas

### Problema: "Authentication failed"
- **Solução**: Verificar se a senha está correta
- **Verificar**: Se não há espaços extras na senha

### Problema: "Connection timeout"
- **Solução**: Verificar se a porta 587 não está bloqueada
- **Verificar**: Firewall ou antivírus

### Problema: "Email não chega"
- **Solução**: Verificar caixa de spam
- **Verificar**: Email de destino está correto

## 🔍 Verificar Funcionamento

### 1. Logs do Backend
```bash
# Deve aparecer:
[EmailService] Conexão com servidor de email verificada com sucesso
[EmailService] Email de aprovação enviado para teste@exemplo.com: <id>
```

### 2. Resposta da API
```json
{
  "success": true,
  "message": "Serviço de email testado com sucesso",
  "data": {
    "connectionTest": true,
    "testEmailSent": true,
    "message": "Serviço de email funcionando corretamente"
  }
}
```

## 🎯 Próximo Passo

Após o teste bem-sucedido, você pode:
1. **Aprovar rifas** no painel admin
2. **Emails serão enviados automaticamente** para os clientes
3. **Cada email incluirá** os códigos únicos das rifas

---

**🎉 Se tudo funcionar, o sistema está pronto para uso em produção!**
