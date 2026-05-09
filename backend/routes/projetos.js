// ============================================================
// ROTAS DE PROJETOS
// Arquivo: routes/projetos.js
// ============================================================

const express = require('express');
const { listarProjetos, detalhesProjeto, criarProjeto, atualizarProjeto, deletarProjeto } = require('../controllers/projetosController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/projetos — Listar todos os projetos
router.get('/', listarProjetos);

// GET /api/projetos/:id — Detalhes de um projeto
router.get('/:id', detalhesProjeto);

// POST /api/projetos — Criar novo projeto (admin)
router.post('/', authMiddleware, adminMiddleware, criarProjeto);

// PUT /api/projetos/:id — Atualizar projeto (admin)
router.put('/:id', authMiddleware, adminMiddleware, atualizarProjeto);

// DELETE /api/projetos/:id — Deletar projeto (admin)
router.delete('/:id', authMiddleware, adminMiddleware, deletarProjeto);

module.exports = router;
