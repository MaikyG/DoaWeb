// ============================================================
// CONTROLLER DE AUTENTICAÇÃO
// Arquivo: controllers/authController.js
// ============================================================

const bcrypt    = require('bcryptjs');
const db        = require('../database/init');
const { gerarToken } = require('../middleware/auth');

// ---- Validações ----
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarSenha(senha) {
  return senha && senha.length >= 6;
}

// ---- Cadastro ----
async function cadastro(req, res) {
  try {
    const { nome, email, senha, telefone } = req.body;

    // Validações básicas
    if (!nome || !nome.trim()) {
      return res.status(400).json({ success: false, message: 'Nome é obrigatório.' });
    }
    if (!email || !validarEmail(email)) {
      return res.status(400).json({ success: false, message: 'E-mail inválido.' });
    }
    if (!validarSenha(senha)) {
      return res.status(400).json({ success: false, message: 'Senha deve ter pelo menos 6 caracteres.' });
    }

    // Verificar se e-mail já está em uso
    const existente = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email.toLowerCase().trim());
    if (existente) {
      return res.status(409).json({ success: false, message: 'Este e-mail já está cadastrado.' });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(senha, 12);

    // Inserir usuário
    const result = db.prepare(`
      INSERT INTO usuarios (nome, email, senha_hash, telefone, tipo)
      VALUES (?, ?, ?, ?, 'doador')
    `).run(nome.trim(), email.toLowerCase().trim(), senhaHash, telefone?.trim() || null);

    // Buscar usuário criado
    const usuario = db.prepare('SELECT id, nome, email, tipo, criado_em FROM usuarios WHERE id = ?').get(result.lastInsertRowid);

    const token = gerarToken(usuario);

    return res.status(201).json({
      success: true,
      message: 'Conta criada com sucesso!',
      token,
      user: usuario,
    });
  } catch (err) {
    console.error('[AUTH] Erro no cadastro:', err);
    return res.status(500).json({ success: false, message: 'Erro ao criar conta. Tente novamente.' });
  }
}

// ---- Login ----
async function login(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ success: false, message: 'E-mail e senha são obrigatórios.' });
    }

    // Buscar usuário
    const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ? AND ativo = 1').get(email.toLowerCase().trim());
    if (!usuario) {
      return res.status(401).json({ success: false, message: 'E-mail ou senha incorretos.' });
    }

    // Verificar senha
    const senhaOk = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaOk) {
      return res.status(401).json({ success: false, message: 'E-mail ou senha incorretos.' });
    }

    // Gerar token
    const token = gerarToken(usuario);

    return res.json({
      success: true,
      message: 'Login realizado com sucesso!',
      token,
      user: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    });
  } catch (err) {
    console.error('[AUTH] Erro no login:', err);
    return res.status(500).json({ success: false, message: 'Erro ao fazer login. Tente novamente.' });
  }
}

// ---- Perfil do usuário logado ----
function perfil(req, res) {
  try {
    const usuario = db.prepare(`
      SELECT u.id, u.nome, u.email, u.telefone, u.tipo, u.criado_em,
             COUNT(d.id) AS total_doacoes,
             COALESCE(SUM(d.valor), 0) AS total_doado
      FROM usuarios u
      LEFT JOIN doacoes d ON d.usuario_id = u.id AND d.status = 'confirmado'
      WHERE u.id = ?
      GROUP BY u.id
    `).get(req.user.id);

    if (!usuario) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado.' });
    }

    return res.json({ success: true, user: usuario });
  } catch (err) {
    console.error('[AUTH] Erro no perfil:', err);
    return res.status(500).json({ success: false, message: 'Erro ao buscar perfil.' });
  }
}

module.exports = { cadastro, login, perfil };