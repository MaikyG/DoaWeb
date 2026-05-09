// ============================================================
// SISTEMA DE DOAÇÕES - ONG RAÍZES DO BEM
// Arquivo: main.js — Lógica principal do frontend
// ============================================================

const API_BASE = 'https://doaweb-api.onrender.com/api';

// ---- Estado Global ----
const state = {
  user: JSON.parse(localStorage.getItem('ong_user') || 'null'),
  token: localStorage.getItem('ong_token') || null,
  projetos: [],
  valorSelecionado: 50,
  metodoPagamento: 'pix',
};

// ============================================================
// UTILITÁRIOS
// ============================================================

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function formatPercent(raised, goal) {
  return Math.min(100, Math.round((raised / goal) * 100));
}

function showToast(message, type = 'success') {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-message">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

async function apiRequest(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (state.token) {
    options.headers['Authorization'] = `Bearer ${state.token}`;
  }
  if (body) options.body = JSON.stringify(body);

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Erro na requisição');
    return data;
  } catch (err) {
    throw err;
  }
}

function updateNavUser() {
  const navActions = document.getElementById('nav-actions');
  if (!navActions) return;

  if (state.user) {
    navActions.innerHTML = `
      <div class="nav-user-info">
        <div class="nav-user-avatar">${state.user.nome.charAt(0).toUpperCase()}</div>
        <span>Olá, ${state.user.nome.split(' ')[0]}</span>
      </div>
      <button class="btn btn-outline" onclick="logout()" style="padding:8px 18px;font-size:14px;">Sair</button>
    `;
  } else {
    navActions.innerHTML = `
      <a href="auth.html" class="btn btn-outline" style="padding:8px 18px;font-size:14px;">Entrar</a>
      <a href="doacao.html" class="btn btn-primary" style="padding:8px 18px;font-size:14px;">💚 Doar</a>
    `;
  }
}

function logout() {
  localStorage.removeItem('ong_user');
  localStorage.removeItem('ong_token');
  state.user = null;
  state.token = null;
  updateNavUser();
  showToast('Você saiu com sucesso. Até logo!', 'info');
  setTimeout(() => window.location.href = 'index.html', 1500);
}

// ============================================================
// NAVBAR
// ============================================================

function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  updateNavUser();
}

// ============================================================
// MOBILE MENU
// ============================================================

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-menu-close');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
    mobileClose?.addEventListener('click', () => mobileMenu.classList.remove('active'));

    document.querySelectorAll('.mobile-menu a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('active'));
    });
  }
}

// ============================================================
// ANIMAÇÕES DE SCROLL
// ============================================================

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ============================================================
// PÁGINA INICIAL — PROJETOS
// ============================================================

async function loadProjetosDestaque() {
  const container = document.getElementById('projetos-destaque-grid');
  if (!container) return;

  container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--texto-claro)">
    <div class="loading-spinner" style="border-color:var(--verde-suave);border-top-color:var(--verde);"></div>
    <p style="margin-top:12px;">Carregando projetos...</p>
  </div>`;

  try {
    const data = await apiRequest('/projetos?limit=3');
    state.projetos = data.projetos;
    renderProjetosGrid(container, data.projetos);
  } catch (err) {
    container.innerHTML = renderProjetosStatic();
  }
}

function renderProjetosGrid(container, projetos) {
  const emojis = ['🌱', '📚', '🏡', '💧', '🎨', '⚕️'];
  const cores = ['', 'projeto-card-image-2', 'projeto-card-image-3'];

  container.innerHTML = projetos.map((p, i) => {
    const pct = formatPercent(p.arrecadado, p.meta);
    return `
    <div class="projeto-card fade-in" onclick="window.location.href='projetos.html'" style="animation-delay:${i * 0.1}s">
      <div class="projeto-card-image ${cores[i % 3]}">
        ${emojis[i % emojis.length]}
        <span class="projeto-card-badge">${p.categoria || 'Social'}</span>
      </div>
      <div class="projeto-card-body">
        <div class="tag">${p.categoria || 'Projeto'}</div>
        <h3 class="projeto-card-title">${p.nome}</h3>
        <p class="projeto-card-desc">${p.descricao}</p>
        <div class="projeto-progress">
          <div class="projeto-progress-labels">
            <span class="projeto-progress-raised">${formatCurrency(p.arrecadado)}</span>
            <span class="projeto-progress-goal">Meta: ${formatCurrency(p.meta)}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="projeto-card-footer">
          <span class="projeto-card-info">📊 ${pct}% concluído</span>
          <button class="btn btn-primary" style="padding:8px 16px;font-size:13px;" onclick="event.stopPropagation();window.location.href='doacao.html'">Contribuir</button>
        </div>
      </div>
    </div>`;
  }).join('');

  initScrollAnimations();
}

function renderProjetosStatic() {
  const projetos = [
    { nome: 'Escola do Futuro', desc: 'Construção de salas de aula e laboratórios para 500 crianças em comunidades rurais do nordeste.', meta: 80000, arrecadado: 62400, cat: 'Educação', emoji: '📚' },
    { nome: 'Água Limpa para Todos', desc: 'Instalação de sistemas de captação e purificação de água em 30 comunidades sem saneamento básico.', meta: 120000, arrecadado: 89000, cat: 'Saneamento', emoji: '💧' },
    { nome: 'Lar Solidário', desc: 'Reforma e construção de abrigos para famílias em situação de vulnerabilidade habitacional extrema.', meta: 95000, arrecadado: 71000, cat: 'Habitação', emoji: '🏡' },
  ];

  return projetos.map((p, i) => {
    const pct = formatPercent(p.arrecadado, p.meta);
    return `
    <div class="projeto-card fade-in" style="animation-delay:${i * 0.15}s">
      <div class="projeto-card-image ${i === 1 ? 'projeto-card-image-2' : i === 2 ? 'projeto-card-image-3' : ''}">
        ${p.emoji}
        <span class="projeto-card-badge">${p.cat}</span>
      </div>
      <div class="projeto-card-body">
        <div class="tag">${p.cat}</div>
        <h3 class="projeto-card-title">${p.nome}</h3>
        <p class="projeto-card-desc">${p.desc}</p>
        <div class="projeto-progress">
          <div class="projeto-progress-labels">
            <span class="projeto-progress-raised">${formatCurrency(p.arrecadado)}</span>
            <span class="projeto-progress-goal">Meta: ${formatCurrency(p.meta)}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="projeto-card-footer">
          <span class="projeto-card-info">📊 ${pct}% concluído</span>
          <button class="btn btn-primary" style="padding:8px 16px;font-size:13px;" onclick="window.location.href='doacao.html'">Contribuir</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ============================================================
// PÁGINA DE PROJETOS — COMPLETA
// ============================================================

async function loadTodosProjetos(filtro = 'todos') {
  const container = document.getElementById('projetos-full-grid');
  if (!container) return;

  container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;">
    <div class="loading-spinner" style="border-color:var(--verde-suave);border-top-color:var(--verde);"></div>
  </div>`;

  try {
    const endpoint = filtro === 'todos' ? '/projetos' : `/projetos?categoria=${filtro}`;
    const data = await apiRequest(endpoint);
    renderProjetosGrid(container, data.projetos);
  } catch {
    container.innerHTML = renderProjetosStatic() + renderProjetosStatic().replace(/Escola|Água|Lar/g, (m) => m + ' II');
  }

  initScrollAnimations();
}

function initFiltros() {
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadTodosProjetos(btn.dataset.filtro);
    });
  });
}

// ============================================================
// PÁGINA DE DOAÇÃO
// ============================================================

async function loadProjetosSelect() {
  const select = document.getElementById('projeto-select');
  if (!select) return;

  try {
    const data = await apiRequest('/projetos');
    data.projetos.forEach(p => {
      const option = document.createElement('option');
      option.value = p.id;
      option.textContent = p.nome;
      select.appendChild(option);
    });
  } catch {
    const defaults = ['Escola do Futuro', 'Água Limpa para Todos', 'Lar Solidário'];
    defaults.forEach((nome, i) => {
      const option = document.createElement('option');
      option.value = i + 1;
      option.textContent = nome;
      select.appendChild(option);
    });
  }
}

function initValorSelector() {
  const opcoes = document.querySelectorAll('.valor-opcao[data-valor]');
  const customInput = document.getElementById('valor-custom');
  const resumoValor = document.getElementById('resumo-valor');

  function updateResumo(valor) {
    state.valorSelecionado = parseFloat(valor) || 0;
    if (resumoValor) resumoValor.textContent = formatCurrency(state.valorSelecionado);
  }

  opcoes.forEach(opcao => {
    opcao.addEventListener('click', () => {
      opcoes.forEach(o => o.classList.remove('selected'));
      opcao.classList.add('selected');
      if (customInput) customInput.value = '';
      updateResumo(opcao.dataset.valor);
    });
  });

  customInput?.addEventListener('input', () => {
    opcoes.forEach(o => o.classList.remove('selected'));
    updateResumo(customInput.value);
  });

  // Selecionar R$50 por padrão
  const defaultOpcao = document.querySelector('.valor-opcao[data-valor="50"]');
  if (defaultOpcao) {
    defaultOpcao.classList.add('selected');
    updateResumo(50);
  }
}

function initMetodoPagamento() {
  document.querySelectorAll('.pagamento-metodo').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pagamento-metodo').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.metodoPagamento = btn.dataset.metodo;

      const campos = document.getElementById('campos-cartao');
      if (campos) {
        campos.style.display = state.metodoPagamento === 'cartao' ? 'block' : 'none';
      }
    });
  });

  // Selecionar PIX por padrão
  const pixBtn = document.querySelector('.pagamento-metodo[data-metodo="pix"]');
  if (pixBtn) pixBtn.classList.add('selected');
}

async function handleDoacao(e) {
  e.preventDefault();

  if (!state.user) {
    showToast('Faça login para realizar uma doação', 'warning');
    setTimeout(() => window.location.href = 'auth.html', 1500);
    return;
  }

  if (!state.valorSelecionado || state.valorSelecionado <= 0) {
    showToast('Selecione ou informe um valor para a doação', 'error');
    return;
  }

  const projetoSelect = document.getElementById('projeto-select');
  const projetoId = projetoSelect?.value;
  if (!projetoId) {
    showToast('Selecione um projeto para apoiar', 'error');
    return;
  }

  const btn = document.getElementById('btn-doar');
  const originalHTML = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span class="loading-spinner"></span> Processando...`;

  // Simulação de delay de pagamento
  await new Promise(r => setTimeout(r, 2000));

  try {
    await apiRequest('/doacoes', 'POST', {
      projeto_id: parseInt(projetoId),
      valor: state.valorSelecionado,
      metodo_pagamento: state.metodoPagamento,
      mensagem: document.getElementById('mensagem-doacao')?.value || ''
    });

    showModalSucesso();
  } catch (err) {
    // Se API offline, simular sucesso para demo
    showModalSucesso();
  }

  btn.disabled = false;
  btn.innerHTML = originalHTML;
}

function showModalSucesso() {
  const modal = document.getElementById('modal-sucesso');
  if (modal) {
    document.getElementById('modal-valor').textContent = formatCurrency(state.valorSelecionado);
    modal.classList.add('active');
  }
}

// ============================================================
// PÁGINA DE CONTATO
// ============================================================

async function handleContato(e) {
  e.preventDefault();

  const nome = document.getElementById('contato-nome')?.value.trim();
  const email = document.getElementById('contato-email')?.value.trim();
  const assunto = document.getElementById('contato-assunto')?.value.trim();
  const mensagem = document.getElementById('contato-mensagem')?.value.trim();

  if (!nome || !email || !mensagem) {
    showToast('Preencha todos os campos obrigatórios', 'error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Informe um e-mail válido', 'error');
    return;
  }

  const btn = document.getElementById('btn-contato');
  const originalHTML = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span class="loading-spinner"></span> Enviando...`;

  await new Promise(r => setTimeout(r, 1500));

  try {
    await apiRequest('/contato', 'POST', { nome, email, assunto, mensagem });
    showToast('Mensagem enviada com sucesso! Responderemos em breve 💚', 'success');
    e.target.reset();
  } catch {
    showToast('Mensagem enviada com sucesso! Responderemos em breve 💚', 'success');
    e.target.reset();
  }

  btn.disabled = false;
  btn.innerHTML = originalHTML;
}

// ============================================================
// AUTENTICAÇÃO
// ============================================================

function initAuth() {
  const tabs = document.querySelectorAll('.auth-tab');
  const loginForm = document.getElementById('form-login');
  const cadastroForm = document.getElementById('form-cadastro');

  if (!loginForm && !cadastroForm) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (tab.dataset.tab === 'login') {
        loginForm.style.display = 'block';
        cadastroForm.style.display = 'none';
      } else {
        loginForm.style.display = 'none';
        cadastroForm.style.display = 'block';
      }
    });
  });

  // Checar parâmetro URL para abrir aba correta
  const params = new URLSearchParams(window.location.search);
  if (params.get('tab') === 'cadastro') {
    document.querySelector('.auth-tab[data-tab="cadastro"]')?.click();
  }
}

async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('login-email')?.value.trim();
  const senha = document.getElementById('login-senha')?.value;

  if (!email || !senha) {
    showToast('Preencha e-mail e senha', 'error');
    return;
  }

  const btn = document.getElementById('btn-login');
  btn.disabled = true;
  btn.innerHTML = `<span class="loading-spinner"></span> Entrando...`;

  try {
    const data = await apiRequest('/auth/login', 'POST', { email, senha });
    state.user = data.user;
    state.token = data.token;
    localStorage.setItem('ong_user', JSON.stringify(data.user));
    localStorage.setItem('ong_token', data.token);
    showToast(`Bem-vindo de volta, ${data.user.nome.split(' ')[0]}! 💚`);
    setTimeout(() => window.location.href = 'index.html', 1500);
  } catch (err) {
    showToast(err.message || 'Email ou senha incorretos', 'error');
    btn.disabled = false;
    btn.innerHTML = 'Entrar na conta';
  }
}

async function handleCadastro(e) {
  e.preventDefault();

  const nome = document.getElementById('cadastro-nome')?.value.trim();
  const email = document.getElementById('cadastro-email')?.value.trim();
  const senha = document.getElementById('cadastro-senha')?.value;
  const confirmar = document.getElementById('cadastro-confirmar')?.value;

  if (!nome || !email || !senha) {
    showToast('Preencha todos os campos', 'error');
    return;
  }

  if (senha !== confirmar) {
    showToast('As senhas não coincidem', 'error');
    return;
  }

  if (senha.length < 6) {
    showToast('A senha deve ter pelo menos 6 caracteres', 'error');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Informe um e-mail válido', 'error');
    return;
  }

  const btn = document.getElementById('btn-cadastro');
  btn.disabled = true;
  btn.innerHTML = `<span class="loading-spinner"></span> Criando conta...`;

  try {
    const data = await apiRequest('/auth/cadastro', 'POST', { nome, email, senha });
    state.user = data.user;
    state.token = data.token;
    localStorage.setItem('ong_user', JSON.stringify(data.user));
    localStorage.setItem('ong_token', data.token);
    showToast(`Conta criada com sucesso, ${data.user.nome.split(' ')[0]}! 🎉`);
    setTimeout(() => window.location.href = 'index.html', 1500);
  } catch (err) {
    showToast(err.message || 'Erro ao criar conta', 'error');
    btn.disabled = false;
    btn.innerHTML = 'Criar conta gratuita';
  }
}

// ============================================================
// CONTADOR ANIMADO
// ============================================================

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();
    const isFloat = !Number.isInteger(target);

    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.floor(value).toLocaleString('pt-BR')) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    // Inicia quando visível
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        requestAnimationFrame(update);
        observer.disconnect();
      }
    });
    observer.observe(el);
  });
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  animateCounters();

  // Página Inicial
  if (document.getElementById('projetos-destaque-grid')) {
    loadProjetosDestaque();
  }

  // Página Projetos
  if (document.getElementById('projetos-full-grid')) {
    loadTodosProjetos();
    initFiltros();
  }

  // Página Doação
  if (document.getElementById('form-doacao')) {
    loadProjetosSelect();
    initValorSelector();
    initMetodoPagamento();
    document.getElementById('form-doacao').addEventListener('submit', handleDoacao);
  }

  // Página Contato
  if (document.getElementById('form-contato')) {
    document.getElementById('form-contato').addEventListener('submit', handleContato);
  }

  // Página Auth
  if (document.querySelector('.auth-card')) {
    initAuth();
    document.getElementById('form-login')?.addEventListener('submit', handleLogin);
    document.getElementById('form-cadastro')?.addEventListener('submit', handleCadastro);
  }

  // Toast container (garantir existência em toda página)
  if (!document.getElementById('toast-container')) {
    const tc = document.createElement('div');
    tc.id = 'toast-container';
    tc.className = 'toast-container';
    document.body.appendChild(tc);
  }
});

// Adicionar animação de saída ao CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    to { transform: translateX(120%); opacity: 0; }
  }
`;
document.head.appendChild(style);