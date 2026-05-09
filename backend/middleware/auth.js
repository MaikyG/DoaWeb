// ============================================================
// MIDDLEWARE DE AUTENTICAÇÃO JWT
// Arquivo: middleware/auth.js
// ============================================================

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'ong_raizes_do_bem_secret_2025_mude_em_producao';

/**
 * Middleware que verifica o JWT e injeta req.user
 * Uso: router.get('/rota', authMiddleware, controller)
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Acesso negado. Token de autenticação não fornecido.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Sessão expirada. Faça login novamente.',
      });
    }
    return res.status(401).json({
      success: false,
      message: 'Token inválido. Faça login novamente.',
    });
  }
}

/**
 * Middleware que verifica se o usuário é admin
 * Deve ser usado após authMiddleware
 */
function adminMiddleware(req, res, next) {
  if (req.user?.tipo !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Acesso restrito a administradores.',
    });
  }
  next();
}

/**
 * Gera um JWT para o usuário
 */
function gerarToken(usuario) {
  return jwt.sign(
    {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

module.exports = { authMiddleware, adminMiddleware, gerarToken };