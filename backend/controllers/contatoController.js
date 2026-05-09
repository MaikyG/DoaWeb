// ============================================================
// CONTROLLER DE CONTATO
// Arquivo: controllers/contatoController.js
// ============================================================

const db = require('../database/init');

// ---- Validações ----
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Enviar mensagem de contato ----
function enviarMensagem(req, res) {
  try {
    const { nome, email, telefone, assunto, mensagem } = req.body;

    // Validações
    if (!nome || !nome.trim()) {
      return res.status(400).json({ success: false, message: 'Nome é obrigatório.' });
    }
    if (!email || !validarEmail(email)) {
      return res.status(400).json({ success: false, message: 'E-mail inválido.' });
    }
    if (!mensagem || !mensagem.trim()) {
      return res.status(400).json({ success: false, message: 'Mensagem é obrigatória.' });
    }

    // Inserir mensagem
    const result = db.prepare(`
      INSERT INTO contatos (nome, email, telefone, assunto, mensagem)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      nome.trim(),
      email.toLowerCase().trim(),
      telefone?.trim() || null,
      assunto?.trim() || null,
      mensagem.trim()
    );

    return res.status(201).json({
      success: true,
      message: 'Mensagem enviada com sucesso! Entraremos em contato em breve. 💚',
      id: result.lastInsertRowid,
    });
  } catch (err) {
    console.error('[CONTATO] Erro ao enviar mensagem:', err);
    return res.status(500).json({ success: false, message: 'Erro ao enviar mensagem.' });
  }
}

// ---- Listar mensagens (admin) ----
function listarMensagens(req, res) {
  try {
    const { lido } = req.query;
    let query = 'SELECT * FROM contatos';
    const params = [];

    if (lido !== undefined) {
      query += ' WHERE lido = ?';
      params.push(lido === 'true' ? 1 : 0);
    }

    query += ' ORDER BY criado_em DESC';

    const mensagens = db.prepare(query).all(...params);

    return res.json({
      success: true,
      total: mensagens.length,
      mensagens,
    });
  } catch (err) {
    console.error('[CONTATO] Erro ao listar mensagens:', err);
    return res.status(500).json({ success: false, message: 'Erro ao listar mensagens.' });
  }
}

// ---- Marcar mensagem como lida (admin) ----
function marcarLido(req, res) {
  try {
    const { id } = req.params;

    // Verificar se mensagem existe
    const mensagem = db.prepare('SELECT * FROM contatos WHERE id = ?').get(id);
    if (!mensagem) {
      return res.status(404).json({ success: false, message: 'Mensagem não encontrada.' });
    }

    // Marcar como lida
    db.prepare('UPDATE contatos SET lido = 1 WHERE id = ?').run(id);

    return res.json({
      success: true,
      message: 'Mensagem marcada como lida.',
    });
  } catch (err) {
    console.error('[CONTATO] Erro ao marcar como lida:', err);
    return res.status(500).json({ success: false, message: 'Erro ao marcar mensagem.' });
  }
}

module.exports = { enviarMensagem, listarMensagens, marcarLido };
