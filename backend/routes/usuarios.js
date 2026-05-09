// ============================================================
// ROTAS DE USUÁRIOS
// Arquivo: routes/usuarios.js
// ============================================================

const express = require('express');
const { listarUsuarios, detalhesUsuario, atualizarUsuario, desativarUsuario } = require('../controllers/usuariosController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/usuarios — Listar usuários (admin)
router.get('/', authMiddleware, adminMiddleware, listarUsuarios);

// GET /api/usuarios/:id — Detalhes de um usuário (admin ou próprio usuário)
router.get('/:id', authMiddleware, detalhesUsuario);

// PUT /api/usuarios/:id — Atualizar dados do usuário
router.put('/:id', authMiddleware, atualizarUsuario);

// DELETE /api/usuarios/:id — Desativar usuário (admin)
router.delete('/:id', authMiddleware, adminMiddleware, desativarUsuario);

module.exports = router;
