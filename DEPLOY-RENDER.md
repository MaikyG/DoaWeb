# 🚀 Deploy no Render.com

Render é a forma mais fácil de fazer deploy! É grátis e suporta Node.js.

## 📋 Passo a Passo

### 1. Criar conta no Render
- Acesse: https://render.com
- Sign up com GitHub ou Google
- Conecte sua conta GitHub

### 2. Criar um novo Serviço Web
1. Clique em "New +" → "Web Service"
2. Selecione seu repositório `DoaWeb`
3. Preencha os dados:
   - **Name:** doaweb-api (ou outro nome)
   - **Environment:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && node server.js`
   - **Plan:** Free

### 3. Variáveis de Ambiente
Adicione no Render:
```
PORT=3000
JWT_SECRET=sua-chave-super-secreta-aleatorio-123abc
NODE_ENV=production
```

### 4. Deploy Automático
- Cada push para `main` será deployado automaticamente
- Você pode ver os logs em tempo real

### 5. Seu Site Estará Em
```
https://doaweb-api.onrender.com
```

## 📝 Para o Frontend (Vercel)

### 1. Push apenas pasta frontend para Vercel
```bash
cd frontend
npm install -D vercel
npx vercel
```

### 2. Ou manualmente:
1. Acesse: https://vercel.com
2. Clique "New Project"
3. Selecione o repositório
4. Defina root directory como `frontend`
5. Deploy!

## 🔗 Conectar Frontend e Backend

Após deploy, edite `frontend/js/main.js`:

```javascript
// Altere isto:
const API_BASE = 'http://localhost:3000/api';

// Para isto:
const API_BASE = 'https://doaweb-api.onrender.com/api';
```

## ✅ Checklist

- [ ] Repositório no GitHub criado
- [ ] Git push feito
- [ ] Conta Render criada
- [ ] Variáveis de ambiente configuradas
- [ ] Backend deployado no Render
- [ ] Frontend deployado (Vercel ou Netlify)
- [ ] API_BASE atualizado no frontend
- [ ] Site funcionando em produção

## 🆘 Troubleshooting

**Erro: Cannot find module**
- Execute: `cd backend && npm install`

**CORS error**
- Adicione origem Render ao CORS em `backend/server.js`

**Banco de dados não persiste**
- Render reseta arquivos. Use PostgreSQL (pago) ou MongoDB (grátis com Atlas)

---

**Parabéns! Seu site está no ar! 🎉**
