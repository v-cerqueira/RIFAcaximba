# 📧 Configuração do Serviço de Email

Este documento explica como configurar o serviço de email para envio automático de confirmações quando as rifas forem aprovadas.

## 🔧 Configuração das Variáveis de Ambiente

Adicione as seguintes variáveis ao seu arquivo `.env`:

```bash
# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=caximbarifa@gmail.com
SMTP_PASS=Pedini01+
```

**Nota**: As credenciais já estão configuradas para o email da Banda do Caximba.

## 📧 Configuração do Gmail

### 1. Ativar Autenticação de 2 Fatores
- Acesse sua conta Google
- Vá em "Segurança" > "Verificação em duas etapas"
- Ative a verificação em duas etapas

### 2. Gerar Senha de App
- Ainda em "Segurança", vá em "Senhas de app"
- Selecione "Email" como aplicativo
- Gere uma senha de 16 caracteres
- Use esta senha na variável `SMTP_PASS`

### 3. Configurações Alternativas

#### Gmail com SSL (Porta 465)
```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua-senha-de-app
```

#### Outlook/Hotmail
```bash
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=seu-email@outlook.com
SMTP_PASS=sua-senha
```

#### Yahoo
```bash
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=seu-email@yahoo.com
SMTP_PASS=sua-senha-de-app
```

## 🧪 Testando o Serviço

### 1. Endpoint de Teste
```bash
POST /api/payments/test-email
Authorization: Bearer <seu-token-admin>
```

### 2. Verificar Logs
O serviço registra logs detalhados sobre:
- Conexão com servidor SMTP
- Envio de emails
- Erros e falhas

### 3. Teste Manual
```typescript
// No código, você pode testar diretamente:
const emailService = new EmailService();
const result = await emailService.testConnection();
console.log('Conexão:', result);
```

## 📋 Funcionalidades Implementadas

### ✅ Email de Aprovação Automático
- Enviado automaticamente quando uma rifa é aprovada
- Inclui todos os códigos das rifas
- Design responsivo e profissional
- Informações completas da compra

### ✅ Template HTML Personalizado
- Cores da Banda do Caximba
- Layout responsivo para mobile
- Informações organizadas e claras
- Códigos das rifas destacados

### ✅ Tratamento de Erros
- Logs detalhados de sucesso e falha
- Não falha a aprovação se o email falhar
- Retry automático em caso de falha de conexão

## 🚀 Deploy em Produção

### 1. Variáveis de Ambiente
Certifique-se de configurar as variáveis SMTP no seu servidor de produção.

### 2. Serviços Recomendados
- **Gmail**: Gratuito, confiável
- **SendGrid**: Profissional, alta taxa de entrega
- **Mailgun**: Para alto volume
- **Amazon SES**: Econômico para grande volume

### 3. Monitoramento
- Configure alertas para falhas de email
- Monitore logs de envio
- Verifique regularmente a caixa de spam

## 🔍 Troubleshooting

### Problema: "Authentication failed"
**Solução**: Verifique se a senha de app está correta e se a autenticação de 2 fatores está ativa.

### Problema: "Connection timeout"
**Solução**: Verifique se a porta e host estão corretos para seu provedor de email.

### Problema: "Email não chega"
**Solução**: 
- Verifique a caixa de spam
- Confirme se o email de destino está correto
- Teste com um email diferente

### Problema: "Rate limit exceeded"
**Solução**: 
- Gmail: máximo 500 emails/dia
- Configure delays entre envios
- Use serviços profissionais para alto volume

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs do servidor
2. Teste a conexão SMTP
3. Confirme as variáveis de ambiente
4. Teste com email de destino diferente

---

**Nota**: Este serviço é essencial para a experiência do usuário. Sempre teste em ambiente de desenvolvimento antes de fazer deploy em produção.
