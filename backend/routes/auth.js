// ============================================================
// ROTAS DE AUTENTICAÇÃO
// Arquivo: routes/auth.js
// ============================================================

const express = require('express');
const { cadastro, login, perfil } = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/cadastro — Criar nova conta
router.post('/cadastro', cadastro);

// POST /api/auth/login — Fazer login
router.post('/login', login);

// GET /api/auth/perfil — Obter perfil do usuário logado
router.get('/perfil', authMiddleware, perfil);

module.exports = router;
