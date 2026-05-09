// ============================================================
// ROTAS DE CONTATO
// Arquivo: routes/contato.js
// ============================================================

const express = require('express');
const { enviarMensagem, listarMensagens, marcarLido } = require('../controllers/contatoController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/contato — Enviar mensagem de contato
router.post('/', enviarMensagem);

// GET /api/contato — Listar mensagens (admin)
router.get('/', authMiddleware, adminMiddleware, listarMensagens);

// PUT /api/contato/:id — Marcar mensagem como lida (admin)
router.put('/:id/lido', authMiddleware, adminMiddleware, marcarLido);

module.exports = router;
