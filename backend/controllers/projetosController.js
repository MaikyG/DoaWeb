// ============================================================
// CONTROLLER DE PROJETOS
// Arquivo: controllers/projetosController.js
// ============================================================

const db = require('../database/init');

// ---- Listar projetos ----
function listarProjetos(req, res) {
  try {
    const projetos = db.prepare(`
      SELECT p.*,
             COUNT(d.id) AS total_doacoes,
             COALESCE(SUM(d.valor), 0) AS total_doado
      FROM projetos p
      LEFT JOIN doacoes d ON d.projeto_id = p.id AND d.status = 'confirmado'
      WHERE p.ativo = 1
      GROUP BY p.id
      ORDER BY p.criado_em DESC
    `).all();

    return res.json({
      success: true,
      total: projetos.length,
      projetos,
    });
  } catch (err) {
    console.error('[PROJETOS] Erro ao listar projetos:', err);
    return res.status(500).json({ success: false, message: 'Erro ao listar projetos.' });
  }
}

// ---- Detalhes de um projeto ----
function detalhesProjeto(req, res) {
  try {
    const { id } = req.params;

    const projeto = db.prepare(`
      SELECT p.*,
             COUNT(d.id) AS total_doacoes,
             COALESCE(SUM(d.valor), 0) AS total_doado
      FROM projetos p
      LEFT JOIN doacoes d ON d.projeto_id = p.id AND d.status = 'confirmado'
      WHERE p.id = ? AND p.ativo = 1
      GROUP BY p.id
    `).get(id);

    if (!projeto) {
      return res.status(404).json({ success: false, message: 'Projeto não encontrado.' });
    }

    // Buscar últimas doações
    const doacoes = db.prepare(`
      SELECT d.valor, d.mensagem, d.criado_em, u.nome
      FROM doacoes d
      JOIN usuarios u ON d.usuario_id = u.id
      WHERE d.projeto_id = ? AND d.status = 'confirmado'
      ORDER BY d.criado_em DESC
      LIMIT 10
    `).all(id);

    return res.json({
      success: true,
      projeto: {
        ...projeto,
        doacoes_recentes: doacoes,
      },
    });
  } catch (err) {
    console.error('[PROJETOS] Erro ao buscar projeto:', err);
    return res.status(500).json({ success: false, message: 'Erro ao buscar projeto.' });
  }
}

// ---- Criar projeto (admin) ----
function criarProjeto(req, res) {
  try {
    const { nome, descricao, categoria, meta, imagem_url } = req.body;

    // Validações
    if (!nome || !descricao || !meta) {
      return res.status(400).json({ success: false, message: 'Nome, descrição e meta são obrigatórios.' });
    }

    if (meta <= 0) {
      return res.status(400).json({ success: false, message: 'Meta deve ser maior que zero.' });
    }

    const result = db.prepare(`
      INSERT INTO projetos (nome, descricao, categoria, meta, imagem_url)
      VALUES (?, ?, ?, ?, ?)
    `).run(nome, descricao, categoria || 'Social', meta, imagem_url || null);

    const projeto = db.prepare('SELECT * FROM projetos WHERE id = ?').get(result.lastInsertRowid);

    return res.status(201).json({
      success: true,
      message: 'Projeto criado com sucesso!',
      projeto,
    });
  } catch (err) {
    console.error('[PROJETOS] Erro ao criar projeto:', err);
    return res.status(500).json({ success: false, message: 'Erro ao criar projeto.' });
  }
}

// ---- Atualizar projeto (admin) ----
function atualizarProjeto(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, categoria, meta, imagem_url, ativo } = req.body;

    // Verificar se projeto existe
    const projeto = db.prepare('SELECT * FROM projetos WHERE id = ?').get(id);
    if (!projeto) {
      return res.status(404).json({ success: false, message: 'Projeto não encontrado.' });
    }

    // Atualizar campos fornecidos
    const updates = [];
    const values = [];

    if (nome !== undefined) {
      updates.push('nome = ?');
      values.push(nome);
    }
    if (descricao !== undefined) {
      updates.push('descricao = ?');
      values.push(descricao);
    }
    if (categoria !== undefined) {
      updates.push('categoria = ?');
      values.push(categoria);
    }
    if (meta !== undefined) {
      updates.push('meta = ?');
      values.push(meta);
    }
    if (imagem_url !== undefined) {
      updates.push('imagem_url = ?');
      values.push(imagem_url);
    }
    if (ativo !== undefined) {
      updates.push('ativo = ?');
      values.push(ativo);
    }

    updates.push('atualizado_em = CURRENT_TIMESTAMP');
    values.push(id);

    db.prepare(`UPDATE projetos SET ${updates.join(', ')} WHERE id = ?`).run(...values);

    const projetoAtualizado = db.prepare('SELECT * FROM projetos WHERE id = ?').get(id);

    return res.json({
      success: true,
      message: 'Projeto atualizado com sucesso!',
      projeto: projetoAtualizado,
    });
  } catch (err) {
    console.error('[PROJETOS] Erro ao atualizar projeto:', err);
    return res.status(500).json({ success: false, message: 'Erro ao atualizar projeto.' });
  }
}

// ---- Deletar projeto (admin) ----
function deletarProjeto(req, res) {
  try {
    const { id } = req.params;

    // Verificar se projeto existe
    const projeto = db.prepare('SELECT * FROM projetos WHERE id = ?').get(id);
    if (!projeto) {
      return res.status(404).json({ success: false, message: 'Projeto não encontrado.' });
    }

    // Desativar em vez de deletar (manter histórico)
    db.prepare('UPDATE projetos SET ativo = 0, atualizado_em = CURRENT_TIMESTAMP WHERE id = ?').run(id);

    return res.json({
      success: true,
      message: 'Projeto desativado com sucesso.',
    });
  } catch (err) {
    console.error('[PROJETOS] Erro ao deletar projeto:', err);
    return res.status(500).json({ success: false, message: 'Erro ao deletar projeto.' });
  }
}

module.exports = { listarProjetos, detalhesProjeto, criarProjeto, atualizarProjeto, deletarProjeto };
