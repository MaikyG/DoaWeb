# 🧪 GUIA DE TESTES - DoaWeb API

## ✅ Quick Start

O servidor está rodando em: **http://localhost:3000**

---

## 🛠️ Opções de Teste

### 1️⃣ **Postman** (Recomendado)
- Download: https://www.postman.com/downloads/
- Importe a coleção abaixo ou crie manualmente

### 2️⃣ **Insomnia**
- Download: https://insomnia.rest/

### 3️⃣ **Thunder Client** (VS Code)
- Extension: `rangav.vscode-thunder-client`
- Integrado no VS Code

### 4️⃣ **REST Client** (VS Code)
- Extension: `humao.rest-client`
- Arquivo: `test.http`

---

## 📋 ENDPOINTS PARA TESTAR

### 1. Health Check
```
GET http://localhost:3000/api/health
```
✅ Sem autenticação

**Resposta esperada:**
```json
{
  "success": true,
  "message": "API está ativa! 🌱"
}
```

---

### 2. AUTENTICAÇÃO

#### Cadastro
```
POST http://localhost:3000/api/auth/cadastro
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123",
  "telefone": "11987654321"
}
```

#### Login
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "maria@email.com",
  "senha": "teste123"
}
```

**Usuários padrão:**
- Email: `admin@raizesdobem.org.br` | Senha: `admin123`
- Email: `maria@email.com` | Senha: `teste123`

**Resposta (copie o token!):**
```json
{
  "success": true,
  "message": "Login realizado com sucesso!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nome": "Maria Silva",
    "email": "maria@email.com",
    "tipo": "doador"
  }
}
```

#### Perfil do Usuário
```
GET http://localhost:3000/api/auth/perfil
Authorization: Bearer {SEU_TOKEN_AQUI}
```

---

### 3. PROJETOS

#### Listar Projetos
```
GET http://localhost:3000/api/projetos
```
✅ Sem autenticação

#### Detalhes de um Projeto
```
GET http://localhost:3000/api/projetos/1
```

#### Criar Projeto (Admin)
```
POST http://localhost:3000/api/projetos
Authorization: Bearer {TOKEN_ADMIN}
Content-Type: application/json

{
  "nome": "Novo Projeto",
  "descricao": "Descrição do projeto",
  "categoria": "Educação",
  "meta": 50000,
  "imagem_url": "https://exemplo.com/imagem.jpg"
}
```

---

### 4. DOAÇÕES

#### Criar Doação
```
POST http://localhost:3000/api/doacoes
Authorization: Bearer {SEU_TOKEN}
Content-Type: application/json

{
  "projeto_id": 1,
  "valor": 100,
  "metodo_pagamento": "pix",
  "mensagem": "Quero ajudar!"
}
```

#### Minhas Doações
```
GET http://localhost:3000/api/doacoes/minhas
Authorization: Bearer {SEU_TOKEN}
```

#### Listar Doações (Admin)
```
GET http://localhost:3000/api/doacoes
Authorization: Bearer {TOKEN_ADMIN}
```

---

### 5. CONTATO

#### Enviar Mensagem
```
POST http://localhost:3000/api/contato
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "11987654321",
  "assunto": "Informações",
  "mensagem": "Gostaria de saber mais sobre os projetos"
}
```

✅ Sem autenticação

---

### 6. USUÁRIOS

#### Listar Usuários (Admin)
```
GET http://localhost:3000/api/usuarios
Authorization: Bearer {TOKEN_ADMIN}
```

#### Detalhes do Usuário
```
GET http://localhost:3000/api/usuarios/1
Authorization: Bearer {SEU_TOKEN}
```

#### Atualizar Dados
```
PUT http://localhost:3000/api/usuarios/1
Authorization: Bearer {SEU_TOKEN}
Content-Type: application/json

{
  "nome": "Novo Nome",
  "telefone": "11999999999"
}
```

#### Atualizar Senha
```
PUT http://localhost:3000/api/usuarios/1
Authorization: Bearer {SEU_TOKEN}
Content-Type: application/json

{
  "senhaAtual": "senha_atual",
  "senhaNova": "nova_senha123"
}
```

---

## 🔑 Como Usar o Token

1. Faça login e copie o token retornado
2. Adicione em cada requisição autenticada:
   ```
   Authorization: Bearer {SEU_TOKEN_AQUI}
   ```

---

## 📊 Fluxo de Teste Completo

1. **Login** → Copie o token
2. **Ver Perfil** → Teste autenticação
3. **Listar Projetos** → Veja projetos disponíveis
4. **Criar Doação** → Faça uma doação para um projeto
5. **Ver Minhas Doações** → Confirme a doação
6. **Enviar Contato** → Teste formulário de contato

---

## 🐛 Debugging

### Ver logs do servidor:
```
Terminal onde o servidor está rodando
```

### Respostas de erro comuns:

| Código | Significado |
|--------|------------|
| `400` | Dados inválidos |
| `401` | Token expirado ou inválido |
| `403` | Sem permissão (admin) |
| `404` | Recurso não encontrado |
| `409` | Email já cadastrado |

---

## 🎉 Testes do Frontend

Abra no navegador: `http://localhost:5500/frontend/index.html`
(Ou qualquer servidor local que esteja usando)

---

## ⚡ Próximos Passos

- [ ] Testar todos os endpoints
- [ ] Verificar validações
- [ ] Testar autenticação JWT
- [ ] Testar autorização (admin)
- [ ] Testar CORS
- [ ] Testar rate limiting
