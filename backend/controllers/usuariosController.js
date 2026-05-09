// ============================================================
// CONTROLLER DE USUÁRIOS
// Arquivo: controllers/usuariosController.js
// ============================================================

const db = require('../database/init');
const bcrypt = require('bcryptjs');

// ---- Listar usuários (admin) ----
function listarUsuarios(req, res) {
  try {
    const usuarios = db.prepare(`
      SELECT u.id, u.nome, u.email, u.tipo, u.ativo, u.criado_em,
             COUNT(d.id) AS total_doacoes,
             COALESCE(SUM(d.valor), 0) AS total_doado
      FROM usuarios u
      LEFT JOIN doacoes d ON d.usuario_id = u.id AND d.status = 'confirmado'
      GROUP BY u.id
      ORDER BY u.criado_em DESC
    `).all();

    return res.json({
      success: true,
      total: usuarios.length,
      usuarios,
    });
  } catch (err) {
    console.error('[USUARIOS] Erro ao listar usuários:', err);
    return res.status(500).json({ success: false, message: 'Erro ao listar usuários.' });
  }
}

// ---- Detalhes de um usuário ----
function detalhesUsuario(req, res) {
  try {
    const { id } = req.params;
    const usuario_logado = req.user;

    // Verificar permissão: admin ou seu próprio usuário
    if (usuario_logado.id !== parseInt(id) && usuario_logado.tipo !== 'admin') {
      return res.status(403).json({ success: false, message: 'Sem permissão para visualizar este usuário.' });
    }

    const usuario = db.prepare(`
      SELECT u.id, u.nome, u.email, u.telefone, u.tipo, u.ativo, u.criado_em,
             COUNT(d.id) AS total_doacoes,
             COALESCE(SUM(d.valor), 0) AS total_doado
      FROM usuarios u
      LEFT JOIN doacoes d ON d.usuario_id = u.id AND d.status = 'confirmado'
      WHERE u.id = ?
      GROUP BY u.id
    `).get(id);

    if (!usuario) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado.' });
    }

    return res.json({
      success: true,
      usuario,
    });
  } catch (err) {
    console.error('[USUARIOS] Erro ao buscar usuário:', err);
    return res.status(500).json({ success: false, message: 'Erro ao buscar usuário.' });
  }
}

// ---- Atualizar dados do usuário ----
function atualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { nome, email, telefone, senhaAtual, senhaNova } = req.body;
    const usuario_logado = req.user;

    // Verificar permissão: admin ou seu próprio usuário
    if (usuario_logado.id !== parseInt(id) && usuario_logado.tipo !== 'admin') {
      return res.status(403).json({ success: false, message: 'Sem permissão para atualizar este usuário.' });
    }

    // Buscar usuário
    const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(id);
    if (!usuario) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado.' });
    }

    const updates = [];
    const values = [];

    // Atualizar nome
    if (nome !== undefined && nome.trim()) {
      updates.push('nome = ?');
      values.push(nome.trim());
    }

    // Atualizar telefone
    if (telefone !== undefined) {
      updates.push('telefone = ?');
      values.push(telefone?.trim() || null);
    }

    // Atualizar email (verificar se já existe)
    if (email !== undefined && email.trim()) {
      const emailEmUso = db.prepare('SELECT id FROM usuarios WHERE email = ? AND id != ?').get(email.toLowerCase().trim(), id);
      if (emailEmUso) {
        return res.status(409).json({ success: false, message: 'Este e-mail já está em uso.' });
      }
      updates.push('email = ?');
      values.push(email.toLowerCase().trim());
    }

    // Atualizar senha
    if (senhaNova !== undefined && senhaNova.trim()) {
      if (!senhaAtual || !senhaAtual.trim()) {
        return res.status(400).json({ success: false, message: 'Senha atual é obrigatória para alteração.' });
      }

      // Verificar senha atual
      const senhaOk = bcrypt.compareSync(senhaAtual, usuario.senha_hash);
      if (!senhaOk) {
        return res.status(401).json({ success: false, message: 'Senha atual incorreta.' });
      }

      if (senhaNova.length < 6) {
        return res.status(400).json({ success: false, message: 'Nova senha deve ter pelo menos 6 caracteres.' });
      }

      const senhaHash = bcrypt.hashSync(senhaNova, 12);
      updates.push('senha_hash = ?');
      values.push(senhaHash);
    }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, message: 'Nenhum campo para atualizar.' });
    }

    updates.push('atualizado_em = CURRENT_TIMESTAMP');
    values.push(id);

    db.prepare(`UPDATE usuarios SET ${updates.join(', ')} WHERE id = ?`).run(...values);

    const usuarioAtualizado = db.prepare('SELECT id, nome, email, telefone, tipo, criado_em FROM usuarios WHERE id = ?').get(id);

    return res.json({
      success: true,
      message: 'Usuário atualizado com sucesso!',
      usuario: usuarioAtualizado,
    });
  } catch (err) {
    console.error('[USUARIOS] Erro ao atualizar usuário:', err);
    return res.status(500).json({ success: false, message: 'Erro ao atualizar usuário.' });
  }
}

// ---- Desativar usuário (admin) ----
function desativarUsuario(req, res) {
  try {
    const { id } = req.params;

    // Verificar se usuário existe
    const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(id);
    if (!usuario) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado.' });
    }

    // Desativar usuário
    db.prepare('UPDATE usuarios SET ativo = 0, atualizado_em = CURRENT_TIMESTAMP WHERE id = ?').run(id);

    return res.json({
      success: true,
      message: 'Usuário desativado com sucesso.',
    });
  } catch (err) {
    console.error('[USUARIOS] Erro ao desativar usuário:', err);
    return res.status(500).json({ success: false, message: 'Erro ao desativar usuário.' });
  }
}

module.exports = { listarUsuarios, detalhesUsuario, atualizarUsuario, desativarUsuario };
