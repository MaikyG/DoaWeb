// ============================================================
// ROTAS DE DOAÇÕES
// Arquivo: routes/doacoes.js
// ============================================================

const express = require('express');
const { criarDoacao, listarDoacoes, minhasDoacoes, excluirDoacao } = require('../controllers/doaçõesController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/doacoes — Criar nova doação
router.post('/', authMiddleware, criarDoacao);

// GET /api/doacoes — Listar todas as doações (admin)
router.get('/', listarDoacoes);

// GET /api/doacoes/minhas — Minhas doações
router.get('/minhas', authMiddleware, minhasDoacoes);

// DELETE /api/doacoes/:id — Cancelar doação
router.delete('/:id', authMiddleware, excluirDoacao);

module.exports = router;
