# 🚀 Deploy no Railway.app

Railway é super fácil e tem um free tier generoso!

## 📋 Passo a Passo

### 1. Criar Conta
- Acesse: https://railway.app
- Sign up com GitHub
- Autorize o acesso ao GitHub

### 2. Deploy com GitHub
1. Clique "New Project"
2. Selecione "Deploy from GitHub repo"
3. Procure por `DoaWeb`
4. Clique "Deploy Now"

### 3. Railway Detectará Automaticamente
- Lerá `backend/package.json`
- Instalará dependências
- Iniciará com comando de start

### 4. Configurar Variáveis de Ambiente
1. Vá para "Variables"
2. Adicione:
```
JWT_SECRET=sua-chave-aleatorio-super-segura
NODE_ENV=production
```

### 5. Pronto!
- Railway gera uma URL automaticamente
- Exemplo: `https://doaweb-production.up.railway.app`

## 📝 Arquivo Necessário: Procfile

Crie `backend/Procfile`:
```
web: node server.js
```

## 🔗 Conectar ao Frontend

No `frontend/js/main.js`:
```javascript
const API_BASE = 'https://seu-railway-url.railway.app/api';
```

## 💾 Banco de Dados

**Problema:** SQLite não persiste no Railway

**Solução 1: MongoDB** (Recomendado)
```javascript
// Instalar mongoose
npm install mongoose
```

**Solução 2: PostgreSQL no Railway**
1. Clique "Add Plugin"
2. Selecione PostgreSQL
3. Railway conecta automaticamente

## ✅ Checklist

- [ ] Repositório no GitHub
- [ ] Conta Railway criada
- [ ] Projeto conectado ao GitHub
- [ ] Variáveis de ambiente configuradas
- [ ] Procfile criado
- [ ] Deploy bem-sucedido
- [ ] URL gerada e testada

## 🆘 Troubleshooting

**Serviço não inicia:**
- Verifique logs em "Deployments"
- Verifique se `package.json` está em `backend/`

**CORS error:**
```javascript
// backend/server.js
app.use(cors({
  origin: ['http://localhost:8000', 'https://seu-railway-url.railway.app'],
}));
```

---

**Seu site está no ar! 🎉**
