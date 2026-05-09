# DoaWeb - Sistema de Doações para ONG

Uma plataforma moderna de doações para ONGs, desenvolvida com Node.js + Express no backend e HTML5 + CSS3 + JavaScript no frontend.

## 🌱 Características

- ✅ **Autenticação JWT** - Login seguro com tokens
- ✅ **Gestão de Projetos** - CRUD completo de projetos
- ✅ **Sistema de Doações** - Histórico e rastreamento
- ✅ **Formulário de Contato** - Mensagens com validação
- ✅ **Dashboard de Usuários** - Perfil e histórico de doações
- ✅ **Painel Admin** - Gestão completa (em desenvolvimento)
- ✅ **Design Responsivo** - Mobile-first
- ✅ **LGPD Compliant** - Proteção de dados

## 🛠️ Tech Stack

**Backend:**
- Node.js 18+
- Express.js
- SQLite (sql.js)
- JWT Authentication
- CORS enabled

**Frontend:**
- HTML5 Semântico
- CSS3 com variáveis
- JavaScript Vanilla
- Design System customizado

## 📋 Pré-requisitos

- Node.js v18+
- Python 3.7+ (para servir frontend localmente)
- Git

## 🚀 Quick Start

### 1. Clonar Repositório
```bash
git clone https://github.com/seu-usuario/DoaWeb.git
cd DoaWeb
```

### 2. Backend Setup
```bash
cd backend
npm install
node server.js
```
Backend rodará em: `http://localhost:3000`

### 3. Frontend Setup (Terminal separado)
```bash
cd frontend
python -m http.server 8000
```
Frontend rodará em: `http://localhost:8000`

## 📚 Estrutura do Projeto

```
DoaWeb/
├── backend/
│   ├── controllers/      # Lógica da aplicação
│   ├── routes/          # Definição de rotas
│   ├── middleware/      # JWT, validações
│   ├── database/        # Banco de dados
│   ├── server.js        # Servidor principal
│   └── package.json
├── frontend/
│   ├── index.html       # Home page
│   ├── projetos.html    # Lista de projetos
│   ├── doacao.html      # Página de doação
│   ├── auth.html        # Login/Cadastro
│   ├── contato.html     # Formulário de contato
│   ├── css/             # Estilos
│   └── js/              # Scripts
└── README.md
```

## 🔑 Credenciais Padrão

| Tipo | Email | Senha |
|------|-------|-------|
| Admin | `admin@raizesdobem.org.br` | `admin123` |
| Doador | `maria@email.com` | `teste123` |

## 📖 API Endpoints

### Autenticação
- `POST /api/auth/cadastro` - Criar conta
- `POST /api/auth/login` - Fazer login
- `GET /api/auth/perfil` - Perfil do usuário (auth required)

### Projetos
- `GET /api/projetos` - Listar todos
- `GET /api/projetos/:id` - Detalhes do projeto
- `POST /api/projetos` - Criar (admin)
- `PUT /api/projetos/:id` - Atualizar (admin)
- `DELETE /api/projetos/:id` - Deletar (admin)

### Doações
- `POST /api/doacoes` - Criar doação (auth required)
- `GET /api/doacoes/minhas` - Minhas doações (auth required)
- `GET /api/doacoes` - Todas as doações (admin)

### Contato
- `POST /api/contato` - Enviar mensagem
- `GET /api/contato` - Listar mensagens (admin)
- `PUT /api/contato/:id/lido` - Marcar como lida (admin)

## 🧪 Testes

Para testar os endpoints, use:

**REST Client (VS Code):**
```bash
# Abra o arquivo test-api.http
# Clique em "Send Request" para testar cada endpoint
```

**PowerShell:**
```bash
powershell -ExecutionPolicy Bypass -File test-api.ps1
```

**Postman/Insomnia:**
- Importe os endpoints do arquivo `test-api.http`

## 🌍 Deploy

### Opções Recomendadas

#### 1. **Render.com** (Recomendado para iniciantes)
- Free tier disponível
- Deploy automático com Git
- Documentação em `DEPLOY-RENDER.md`

#### 2. **Railway.app**
- Generous free tier
- Muito fácil de usar
- Documentação em `DEPLOY-RAILWAY.md`

#### 3. **Heroku**
- Clássico para Node.js
- Documentação em `DEPLOY-HEROKU.md`

#### 4. **Vercel** (Frontend apenas)
- Perfect para static sites
- Deploy em segundos

## 📝 Variáveis de Ambiente

Criar arquivo `.env` no backend:
```
PORT=3000
JWT_SECRET=sua-chave-secreta-super-segura
NODE_ENV=production
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- Email: seu@email.com

## 🙏 Agradecimentos

- Comunidade Node.js
- Projetos de código aberto inspiradores
- Todos os contribuidores

## 📞 Suporte

Tem dúvidas? Abra uma issue no GitHub ou envie um email!

---

**Desenvolvido com ❤️ para ONGs**
