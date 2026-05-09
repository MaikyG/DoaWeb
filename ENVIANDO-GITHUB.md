# 📤 Enviando para GitHub

Siga os passos abaixo para enviar seu projeto para o GitHub.

## ✅ Pré-requisitos

- ✔️ Git instalado (`git --version`)
- ✔️ Conta no GitHub (crie em https://github.com/signup)
- ✔️ Projeto já tem commits

## 📋 Passo a Passo

### 1. Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Preencha os dados:
   - **Repository name:** `DoaWeb` (ou outro nome)
   - **Description:** (opcional) "Sistema de doações para ONGs"
   - **Public** (para que todos vejam)
3. **NÃO** inicialize com README, .gitignore ou licença (já temos!)
4. Clique "Create repository"

### 2. Conectar Repositório Local ao GitHub

Execute no terminal (na pasta DoaWeb):

```bash
# Adicionar o repositório remoto
git remote add origin https://github.com/SEU-USUARIO/DoaWeb.git

# Renomear branch para main
git branch -M main

# Fazer push
git push -u origin main
```

**Substitua `SEU-USUARIO` pelo seu usuário do GitHub**

### 3. Verificar no GitHub

- Acesse https://github.com/SEU-USUARIO/DoaWeb
- Veja todos os seus arquivos lá!

## 🔄 Próximos Commits

Depois disso, para cada mudança:

```bash
# Ver status
git status

# Adicionar mudanças
git add .

# Fazer commit
git commit -m "Descrição da mudança"

# Fazer push
git push
```

## 🔑 Usando GitHub com Token (Recomendado)

Se pedir senha, use um Personal Access Token:

1. GitHub → Settings → Developer settings → Personal access tokens
2. Clique "Generate new token"
3. Selecione `repo` e `workflow`
4. Copie o token
5. Cole como "senha" ao fazer push

## 🆘 Troubleshooting

**Erro: remote origin already exists**
```bash
git remote remove origin
git remote add origin https://github.com/SEU-USUARIO/DoaWeb.git
```

**Erro: permission denied (publickey)**
- Configure SSH ou use HTTPS com token

**Erro: LF will be replaced by CRLF**
- Isso é normal no Windows, apenas faça push

---

## ✅ Checklist

- [ ] Repositório criado no GitHub
- [ ] `git remote add origin` executado
- [ ] `git push -u origin main` bem-sucedido
- [ ] Arquivos aparecem no GitHub

**Pronto! Seu código está seguro no GitHub! 🎉**
