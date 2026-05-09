// ============================================================
// SERVIDOR PRINCIPAL - API REST ONG RAÍZES DO BEM
// Arquivo: server.js
// ============================================================

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

// Importar banco de dados
const db = require('./database/init');

// Importar rotas
const authRoutes = require('./routes/auth');
const doaçõesRoutes = require('./routes/doacoes');
const projetosRoutes = require('./routes/projetos');
const contatoRoutes = require('./routes/contato');
const usuariosRoutes = require('./routes/usuarios');

// Inicializar Express
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARE GLOBAL
// ============================================================

// CORS - Permitir requisições do frontend
app.use(cors({
  origin: ['http://localhost:5500', 'http://localhost:8000', 'http://localhost:3000', 'https://doa-web-bice.vercel.app'], // Dev e produção
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Rate limiting - Proteção contra brute force
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máx 100 requisições por IP
  message: 'Muitas requisições deste IP, tente novamente mais tarde.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máx 5 tentativas de login por IP
  message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
  skipSuccessfulRequests: true,
});

app.use(limiter);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ============================================================
// ROTAS
// ============================================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API está ativa! 🌱' });
});

// Rotas de autenticação (com rate limiting mais restritivo)
app.use('/api/auth', authLimiter, authRoutes);

// Rotas de doações
app.use('/api/doacoes', doaçõesRoutes);

// Rotas de projetos
app.use('/api/projetos', projetosRoutes);

// Rotas de contato
app.use('/api/contato', contatoRoutes);

// Rotas de usuários
app.use('/api/usuarios', usuariosRoutes);

// ============================================================
// TRATAMENTO DE ERROS
// ============================================================

// 404 - Rota não encontrada
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada.',
    path: req.originalUrl,
  });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Erro interno do servidor.',
  });
});

// ============================================================
// INICIAR SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🌱 API ONG RAÍZES DO BEM iniciada!`);
  console.log(`\n🔗 URL: http://localhost:${PORT}`);
  console.log(`📚 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`${'='.repeat(60)}\n`);
});

module.exports = app;
