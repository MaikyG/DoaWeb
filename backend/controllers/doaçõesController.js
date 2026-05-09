// ============================================================
// CONTROLLER DE DOAÇÕES
// Arquivo: controllers/doaçõesController.js
// ============================================================

const db = require('../database/init');

// ---- Criar doação ----
function criarDoacao(req, res) {
  try {
    const { projeto_id, valor, metodo_pagamento, mensagem } = req.body;
    const usuario_id = req.user.id;

    // Validações
    if (!projeto_id || !valor) {
      return res.status(400).json({ success: false, message: 'Projeto e valor são obrigatórios.' });
    }

    if (valor <= 0) {
      return res.status(400).json({ success: false, message: 'Valor deve ser maior que zero.' });
    }

    // Verificar se projeto existe
    const projeto = db.prepare('SELECT * FROM projetos WHERE id = ? AND ativo = 1').get(projeto_id);
    if (!projeto) {
      return res.status(404).json({ success: false, message: 'Projeto não encontrado.' });
    }

    // Criar doação
    const result = db.prepare(`
      INSERT INTO doacoes (usuario_id, projeto_id, valor, metodo_pagamento, status, mensagem)
      VALUES (?, ?, ?, ?, 'confirmado', ?)
    `).run(usuario_id, projeto_id, valor, metodo_pagamento || 'pix', mensagem || null);

    // Atualizar arrecadado no projeto
    db.prepare('UPDATE projetos SET arrecadado = arrecadado + ? WHERE id = ?').run(valor, projeto_id);

    const doacao = db.prepare('SELECT * FROM doacoes WHERE id = ?').get(result.lastInsertRowid);

    return res.status(201).json({
      success: true,
      message: 'Doação realizada com sucesso! Muito obrigado! 💚',
      doacao,
    });
  } catch (err) {
    console.error('[DOACOES] Erro ao criar doação:', err);
    return res.status(500).json({ success: false, message: 'Erro ao processar doação.' });
  }
}

// ---- Listar doações (admin) ----
function listarDoacoes(req, res) {
  try {
    const doacoes = db.prepare(`
      SELECT d.*, u.nome, u.email, p.nome as projeto_nome
      FROM doacoes d
      JOIN usuarios u ON d.usuario_id = u.id
      JOIN projetos p ON d.projeto_id = p.id
      ORDER BY d.criado_em DESC
    `).all();

    return res.json({
      success: true,
      total: doacoes.length,
      doacoes,
    });
  } catch (err) {
    console.error('[DOACOES] Erro ao listar doações:', err);
    return res.status(500).json({ success: false, message: 'Erro ao listar doações.' });
  }
}

// ---- Minhas doações ----
function minhasDoacoes(req, res) {
  try {
    const usuario_id = req.user.id;

    const doacoes = db.prepare(`
      SELECT d.*, p.nome as projeto_nome, p.imagem_url
      FROM doacoes d
      JOIN projetos p ON d.projeto_id = p.id
      WHERE d.usuario_id = ?
      ORDER BY d.criado_em DESC
    `).all(usuario_id);

    return res.json({
      success: true,
      total: doacoes.length,
      doacoes,
    });
  } catch (err) {
    console.error('[DOACOES] Erro ao buscar minhas doações:', err);
    return res.status(500).json({ success: false, message: 'Erro ao buscar doações.' });
  }
}

// ---- Excluir/Cancelar doação ----
function excluirDoacao(req, res) {
  try {
    const { id } = req.params;
    const usuario_id = req.user.id;

    // Buscar doação
    const doacao = db.prepare('SELECT * FROM doacoes WHERE id = ?').get(id);
    if (!doacao) {
      return res.status(404).json({ success: false, message: 'Doação não encontrada.' });
    }

    // Verificar se é do usuário ou admin
    if (doacao.usuario_id !== usuario_id && req.user?.tipo !== 'admin') {
      return res.status(403).json({ success: false, message: 'Sem permissão para cancelar esta doação.' });
    }

    // Atualizar status para cancelado
    db.prepare('UPDATE doacoes SET status = ? WHERE id = ?').run('cancelado', id);

    // Remover do arrecadado do projeto (se estava confirmada)
    if (doacao.status === 'confirmado') {
      db.prepare('UPDATE projetos SET arrecadado = arrecadado - ? WHERE id = ?').run(doacao.valor, doacao.projeto_id);
    }

    return res.json({
      success: true,
      message: 'Doação cancelada com sucesso.',
    });
  } catch (err) {
    console.error('[DOACOES] Erro ao cancelar doação:', err);
    return res.status(500).json({ success: false, message: 'Erro ao cancelar doação.' });
  }
}

module.exports = { criarDoacao, listarDoacoes, minhasDoacoes, excluirDoacao };
