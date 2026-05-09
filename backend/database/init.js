// ============================================================
// BANCO DE DADOS — SQLite com sql.js (JavaScript puro)
// Arquivo: database/init.js
// ============================================================

const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'ong.sqlite');

let db;
let SQL;

async function initializeDatabase() {
  // Carregar sql.js
  SQL = await initSqlJs();

  // Carregar ou criar banco de dados
  let data;
  try {
    data = fs.readFileSync(DB_PATH);
  } catch (e) {
    console.log('[DB] Criando novo banco de dados...');
  }

  db = new SQL.Database(data);
  console.log('[DB] Banco de dados conectado:', DB_PATH);

  // Executar pragmas
  db.run('PRAGMA foreign_keys = ON');
  db.run('PRAGMA journal_mode = WAL');

  // Criar tabelas
  createTables();
  
  // Seed dados iniciais
  seedDatabase();
  
  // Salvar banco de dados
  saveDatabase();
}

function createTables() {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      nome       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      senha_hash TEXT NOT NULL,
      telefone   TEXT,
      tipo       TEXT NOT NULL DEFAULT 'doador',
      ativo      INTEGER NOT NULL DEFAULT 1,
      criado_em  DATETIME DEFAULT CURRENT_TIMESTAMP,
      atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projetos (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      nome        TEXT NOT NULL,
      descricao   TEXT NOT NULL,
      categoria   TEXT NOT NULL DEFAULT 'Social',
      meta        REAL NOT NULL DEFAULT 10000,
      arrecadado  REAL NOT NULL DEFAULT 0,
      imagem_url  TEXT,
      ativo       INTEGER NOT NULL DEFAULT 1,
      criado_em   DATETIME DEFAULT CURRENT_TIMESTAMP,
      atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS doacoes (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id       INTEGER NOT NULL,
      projeto_id       INTEGER NOT NULL,
      valor            REAL NOT NULL,
      metodo_pagamento TEXT NOT NULL DEFAULT 'pix',
      status           TEXT NOT NULL DEFAULT 'confirmado',
      mensagem         TEXT,
      criado_em        DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
      FOREIGN KEY (projeto_id) REFERENCES projetos(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contatos (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      nome      TEXT NOT NULL,
      email     TEXT NOT NULL,
      telefone  TEXT,
      assunto   TEXT,
      mensagem  TEXT NOT NULL,
      lido      INTEGER NOT NULL DEFAULT 0,
      criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('[DB] Tabelas verificadas/criadas com sucesso.');
}

function seedDatabase() {
  try {
    const result = db.exec('SELECT COUNT(*) as count FROM projetos');
    if (result.length > 0 && result[0].values[0][0] > 0) {
      return;
    }
  } catch (e) {
    // Tabela pode estar vazia
  }

  console.log('[DB] Inserindo dados iniciais...');

  const projetos = [
    ['Escola do Futuro', 'Construção de salas de aula e laboratórios de informática para 500 crianças em comunidades rurais do Nordeste. O projeto prevê a formação de professores e a doação de materiais didáticos para um ensino de qualidade.', 'Educação', 80000, 62400],
    ['Água Limpa para Todos', 'Instalação de sistemas de captação e purificação de água em 30 comunidades sem saneamento básico. Cada sistema atende até 200 famílias e tem vida útil de 15 anos.', 'Saneamento', 120000, 89000],
    ['Lar Solidário', 'Reforma e construção de abrigos para famílias em situação de vulnerabilidade habitacional extrema. Parceria com prefeituras locais para regularização fundiária.', 'Habitação', 95000, 43000],
    ['Arte na Comunidade', 'Oficinas de arte, música, teatro e dança para jovens em situação de risco, desenvolvendo talentos e criando alternativas à violência.', 'Cultura', 45000, 28000],
    ['Saúde para Todos', 'Atendimento médico e odontológico gratuito para comunidades rurais sem acesso a serviços de saúde, com unidades móveis e telemedicina.', 'Saúde', 150000, 98000],
    ['Geração de Renda', 'Capacitação profissional e apoio ao empreendedorismo para mulheres chefes de família, com microcrédito e incubação de negócios locais.', 'Trabalho', 60000, 41000],
  ];

  projetos.forEach(p => {
    db.run('INSERT INTO projetos (nome, descricao, categoria, meta, arrecadado) VALUES (?, ?, ?, ?, ?)', p);
  });

  const adminSenha = bcrypt.hashSync('admin123', 10);
  db.run('INSERT OR IGNORE INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)',
    ['Administrador', 'admin@raizesdobem.org.br', adminSenha, 'admin']);

  const testeSenha = bcrypt.hashSync('teste123', 10);
  db.run('INSERT OR IGNORE INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)',
    ['Maria Silva', 'maria@email.com', testeSenha, 'doador']);

  console.log('[DB] Dados iniciais inseridos com sucesso!');
  console.log('[DB] Usuário admin: admin@raizesdobem.org.br / admin123');
  console.log('[DB] Usuário teste: maria@email.com / teste123');
}

function saveDatabase() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

// Wrapper para compatibilidade com código existente
const dbProxy = {
  prepare: (sql) => ({
    run: function(...args) {
      try {
        db.run(sql, args);
        saveDatabase();
        return { lastInsertRowid: db.getRowsModified(), changes: db.getRowsModified() };
      } catch (err) {
        console.error('[DB] Erro em run:', err);
        return { err };
      }
    },
    get: function(...args) {
      try {
        const result = db.exec(sql, args);
        if (result.length > 0 && result[0].values.length > 0) {
          const columns = result[0].columns;
          const values = result[0].values[0];
          const row = {};
          columns.forEach((col, idx) => {
            row[col] = values[idx];
          });
          return row;
        }
        return undefined;
      } catch (err) {
        console.error('[DB] Erro em get:', err);
        return undefined;
      }
    },
    all: function(...args) {
      try {
        const result = db.exec(sql, args);
        if (result.length > 0) {
          const columns = result[0].columns;
          return result[0].values.map(values => {
            const row = {};
            columns.forEach((col, idx) => {
              row[col] = values[idx];
            });
            return row;
          });
        }
        return [];
      } catch (err) {
        console.error('[DB] Erro em all:', err);
        return [];
      }
    }
  }),
  exec: (sql) => {
    try {
      db.run(sql);
      saveDatabase();
    } catch (err) {
      console.error('[DB] Erro em exec:', err);
    }
  }
};

// Inicializar banco de dados e exportar proxy
initializeDatabase().catch(err => {
  console.error('[DB] Erro ao inicializar banco:', err);
  process.exit(1);
});

module.exports = dbProxy;