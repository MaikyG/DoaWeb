# 🚀 Guia Completo: GitHub + Deploy

## 📚 Arquivos de Referência

1. **[ENVIANDO-GITHUB.md](ENVIANDO-GITHUB.md)** ← Comece por aqui!
   - Como criar repositório no GitHub
   - Como fazer push do código
   - Passo a passo detalhado

2. **[DEPLOY-RENDER.md](DEPLOY-RENDER.md)**
   - Deploy super fácil no Render
   - Free tier, deploy automático
   - Recomendado para iniciantes

3. **[DEPLOY-RAILWAY.md](DEPLOY-RAILWAY.md)**
   - Alternativa ao Render
   - Também com free tier
   - Muito fácil de usar

## ⚡ Quick Start (5 min)

### Passo 1: GitHub (2 min)
```bash
# Na pasta DoaWeb:
git remote add origin https://github.com/SEU-USUARIO/DoaWeb.git
git branch -M main
git push -u origin main
```

### Passo 2: Deploy (3 min)
Escolha um:

**Opção A - Render (Recomendado):**
1. Acesse https://render.com
2. Clique "New Web Service"
3. Selecione `DoaWeb` no GitHub
4. Start Command: `cd backend && node server.js`
5. Build Command: `cd backend && npm install`
6. Deploy! ✅

**Opção B - Railway:**
1. Acesse https://railway.app
2. "New Project" → "Deploy from GitHub"
3. Selecione `DoaWeb`
4. Pronto! ✅

## 🎯 Comparação de Hospedagens

| Plataforma | Preço | Fácil? | Banco de Dados | Suporte |
|-----------|-------|--------|-----------------|---------|
| **Render** | Free | ⭐⭐⭐⭐⭐ | SQLite OK | Bom |
| **Railway** | Free | ⭐⭐⭐⭐⭐ | PostgreSQL | Ótimo |
| **Heroku** | Pago | ⭐⭐⭐⭐ | PostgreSQL | Excelente |
| **Vercel** | Free | ⭐⭐⭐⭐⭐ | N/A (Frontend) | Ótimo |

## 📝 Próximas Mudanças

Após fazer deploy, atualize:

**`frontend/js/main.js`** - Linha 12:
```javascript
// Altere:
const API_BASE = 'http://localhost:3000/api';

// Para:
const API_BASE = 'https://seu-dominio-render.onrender.com/api';
```

## 🔗 URLs Finais

Após deploy, você terá:

```
Backend:  https://seu-backend.onrender.com
Frontend: https://seu-frontend.vercel.app
```

## 💡 Dicas

1. **Free tier suficiente?** Sim! Para ONGs pequenas é perfeito
2. **Precisa de email?** Use SendGrid (grátis com limite)
3. **Precisa de fotos?** Use Cloudinary (grátis)
4. **Banco de dados?** PostgreSQL em Railway é grátis
5. **HTTPS automático?** Sim, Render e Railway fazem isso

## ✅ Checklist Final

- [ ] Projeto no GitHub
- [ ] Backend deployado (Render/Railway)
- [ ] Frontend deployado (Vercel)
- [ ] API_BASE atualizado
- [ ] Site funcionando em produção
- [ ] Testes em produção ok

## 🆘 Precisa de Ajuda?

1. Leia os guides específicos (acima)
2. Verifique os logs de deploy
3. Teste a API com Thunder Client ou Postman
4. Procure por erros CORS

---

## 📞 Suporte

- Render Support: https://render.com/docs
- Railway Docs: https://docs.railway.app
- GitHub Docs: https://docs.github.com

---

**Você consegue! 💪 Boa sorte com o deploy! 🚀**
