/* VIP Leilões - Scripts Globais */

// ========== MOBILE MENU ==========
document.addEventListener('DOMContentLoaded', function() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeTopbar = document.getElementById('close-topbar');
  const topbar = document.getElementById('topbar');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }
  
  if (closeTopbar && topbar) {
    closeTopbar.addEventListener('click', () => topbar.classList.add('hidden'));
  }
});

// ========== DROPDOWN PROFILE ==========
document.addEventListener('DOMContentLoaded', function() {
  const profileBtn = document.getElementById('desktop-profile-btn');
  const dropdown = document.getElementById('desktop-dropdown');
  
  if (profileBtn && dropdown) {
    profileBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      dropdown.classList.toggle('hidden');
    });
    
    document.addEventListener('click', function() {
      dropdown.classList.add('hidden');
    });
  }
});

// ========== AUTH FUNCTIONS ==========
function checkLoginStatus() {
  const isLoggedIn = localStorage.getItem('vip_logado') === 'true';
  const nickname = localStorage.getItem('vip_nickname') || localStorage.getItem('vip_cadastro_apelido') || 'Usuário';
  const adminSession = localStorage.getItem('adminSession');
  const isAdmin = adminSession ? JSON.parse(adminSession).isAdmin : false;
  updateInterface(isLoggedIn, nickname, isAdmin);
}

function updateInterface(isLoggedIn, nickname, isAdmin = false) {
  const authSection = document.getElementById('auth-section');
  const deskProfile = document.getElementById('desk-user-profile');
  const mobileAuthBtns = document.getElementById('mobile-auth-btns');
  const mobileUserProfile = document.getElementById('mobile-user-profile');
  const adminPanelBtn = document.getElementById('admin-panel-btn');
  const adminPanelBtnMobile = document.getElementById('admin-panel-btn-mobile');
  
  if (isLoggedIn) {
    if (authSection) authSection.classList.add('hidden-auth');
    if (deskProfile) {
      deskProfile.classList.remove('hidden-auth');
      const nicknameEl = document.getElementById('desk-nickname');
      if (nicknameEl) nicknameEl.textContent = nickname;
    }
    if (mobileAuthBtns) mobileAuthBtns.classList.add('hidden-auth');
    if (mobileUserProfile) {
      mobileUserProfile.classList.remove('hidden-auth');
      const mobileNicknameEl = document.getElementById('mobile-nickname');
      if (mobileNicknameEl) mobileNicknameEl.textContent = nickname;
    }
    if (isAdmin) {
      if (adminPanelBtn) adminPanelBtn.classList.remove('admin-only');
      if (adminPanelBtnMobile) adminPanelBtnMobile.classList.remove('admin-only');
    } else {
      if (adminPanelBtn) adminPanelBtn.classList.add('admin-only');
      if (adminPanelBtnMobile) adminPanelBtnMobile.classList.add('admin-only');
    }
  } else {
    if (authSection) authSection.classList.remove('hidden-auth');
    if (deskProfile) deskProfile.classList.add('hidden-auth');
    if (mobileAuthBtns) mobileAuthBtns.classList.remove('hidden-auth');
    if (mobileUserProfile) mobileUserProfile.classList.add('hidden-auth');
    if (adminPanelBtn) adminPanelBtn.classList.add('admin-only');
    if (adminPanelBtnMobile) adminPanelBtnMobile.classList.add('admin-only');
  }
}

function logout() {
  localStorage.setItem('vip_logado', 'false');
  localStorage.removeItem('vip_nickname');
  localStorage.removeItem('adminSession');
  updateInterface(false);
  window.location.reload();
}

// ========== LOGIN ==========
async function realizarLogin() {
  const emailInput = document.querySelector('input[name="email"]');
  const senhaInput = document.querySelector('input[name="senha"]');
  
  if (!emailInput || !senhaInput) {
    alert('Erro: Campos de email ou senha não encontrados');
    return;
  }
  
  const email = emailInput.value.trim();
  const senha = senhaInput.value.trim();
  
  if (!email || !senha) {
    alert('Por favor, preencha todos os campos');
    return;
  }
  
  try {
    const usuario = await SupabaseAPI.fazerLogin(email, senha);
    localStorage.setItem('vip_logado', 'true');
    localStorage.setItem('vip_nickname', usuario.nome || 'Usuário');
    localStorage.setItem('vip_email', email);
    
    const urlParams = new URLSearchParams(window.location.search);
    const fromPage = urlParams.get('from');
    
    if (fromPage) {
      window.location.href = fromPage;
    } else {
      window.location.href = 'pagina-inicial.html';
    }
  } catch (error) {
    alert('Erro ao fazer login: ' + error.message);
  }
}

function toggleSenha() {
  const input = document.getElementById('senha');
  const icone = document.getElementById('iconeSenha');
  if (!input || !icone) return;

  if (input.type === 'password') {
    input.type = 'text';
    icone.classList.remove('fa-eye');
    icone.classList.add('fa-eye-slash');
    icone.style.color = 'red';
  } else {
    input.type = 'password';
    icone.classList.remove('fa-eye-slash');
    icone.classList.add('fa-eye');
    icone.style.color = '';
  }
}

// ========== CAROUSEL ==========
class Carousel {
  constructor(container) {
    this.container = container;
    this.track = container.querySelector('.carousel-track');
    this.slides = container.querySelectorAll('.carousel-slide');
    this.current = 0;
    this.init();
  }
  
  init() {
    const prevBtn = this.container.querySelector('.arrow.left');
    const nextBtn = this.container.querySelector('.arrow.right');
    const indicators = this.container.querySelector('.indicators');
    
    if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
    if (nextBtn) nextBtn.addEventListener('click', () => this.next());
    if (indicators) {
      const dots = indicators.querySelectorAll('.indicator');
      dots.forEach((dot, i) => dot.addEventListener('click', () => this.goTo(i)));
    }
  }
  
  goTo(index) {
    this.current = index;
    if (this.track) {
      this.track.style.transform = `translateX(-${index * 100}%)`;
    }
    this.updateIndicators();
  }
  
  next() {
    this.current = (this.current + 1) % this.slides.length;
    this.goTo(this.current);
  }
  
  prev() {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
    this.goTo(this.current);
  }
  
  updateIndicators() {
    const indicators = this.container.querySelector('.indicators');
    if (!indicators) return;
    const dots = indicators.querySelectorAll('.indicator');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.current);
    });
  }
}

// ========== CADASTRO ==========
let tipoUsuario = 'PF';

function selectType(t) {
  tipoUsuario = t;
  const labelDoc = document.getElementById('label-doc');
  const mainDoc = document.getElementById('main_doc');
  const camposPJ = document.getElementById('campos-pj');
  const labelNome = document.getElementById('label-nome');
  
  if (labelDoc) labelDoc.innerText = t === 'PF' ? 'CPF *' : 'CNPJ *';
  if (mainDoc) mainDoc.placeholder = t === 'PF' ? '000.000.000-00' : '00.000.000/0000-00';
  
  if (t === 'PJ') {
    if (camposPJ) camposPJ.classList.remove('hidden');
    if (labelNome) labelNome.innerText = 'Nome do Responsável *';
  } else {
    if (camposPJ) camposPJ.classList.add('hidden');
    if (labelNome) labelNome.innerText = 'Nome Completo *';
  }
  
  goTo(1.5);
}

function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  if (cpf.length !== 11) return false;
  if (/^(\d)\1+$/.test(cpf)) return false;
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf.substring(10, 11));
}

function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/\D/g, '');
  if (cnpj.length !== 14) return false;
  if (/^(\d)\1+$/.test(cnpj)) return false;
  let soma = 0, peso = 2;
  for (let i = 11; i >= 0; i--) {
    soma += parseInt(cnpj.charAt(i)) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }
  let dv1 = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (dv1 !== parseInt(cnpj.charAt(12))) return false;
  soma = 0;
  peso = 2;
  for (let i = 12; i >= 0; i--) {
    soma += parseInt(cnpj.charAt(i)) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }
  let dv2 = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  return dv2 === parseInt(cnpj.charAt(13));
}

function maskDoc(i) {
  let v = i.value.replace(/\D/g, '');
  if (tipoUsuario === 'PF') {
    v = v.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  } else {
    v = v.replace(/^(\d{2})(\d)/, "$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1/$2").replace(/(\d{4})(\d)/, "$1-$2");
  }
  i.value = v;
}

function validarDoc() {
  const doc = document.getElementById('main_doc')?.value;
  const input = document.getElementById('main_doc');
  if (!input) return true;
  
  if (tipoUsuario === 'PF') {
    if (doc.replace(/\D/g, '').length === 11) {
      if (!validarCPF(doc)) {
        input.classList.add('error-input');
        return false;
      }
    }
  } else {
    if (doc.replace(/\D/g, '').length === 14) {
      if (!validarCNPJ(doc)) {
        input.classList.add('error-input');
        return false;
      }
    }
  }
  input.classList.remove('error-input');
  return true;
}

function maskPhone(i) { i.value = i.value.replace(/\D/g, '').replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d)(\d{4})$/, "$1-$2"); }
function maskCEP(i) { i.value = i.value.replace(/\D/g, '').replace(/(\d{5})(\d)/, "$1-$2"); }
function maskDate(i) { i.value = i.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, "$1/$2").replace(/(\d{2})(\d)/, "$1/$2"); }

async function buscarEndereco(cep) {
  const v = cep.replace(/\D/g, '');
  if (v.length !== 8) return;
  try {
    const res = await fetch(`https://viacep.com.br/ws/${v}/json/`);
    const data = await res.json();
    if (!data.erro) {
      document.getElementById('rua').value = data.logradouro;
      document.getElementById('bairro').value = data.bairro;
      document.getElementById('cidade').value = data.localidade;
      document.getElementById('uf').value = data.uf;
    }
  } catch (e) {}
}

function validateAndGo(next) {
  const current = document.querySelector('.step-content:not(.hidden)');
  if (!current) return;
  const fields = current.querySelectorAll('.required');
  let ok = true;
  fields.forEach(f => {
    if (!f.value.trim()) { f.classList.add('error-input'); ok = false; }
    else { f.classList.remove('error-input'); }
  });
  if (ok) goTo(next);
}

function goTo(step) {
  document.querySelectorAll('.step-content').forEach(s => s.classList.add('hidden'));
  if (step === 1) document.getElementById('s1')?.classList.remove('hidden');
  else if (step === 1.5) document.getElementById('s1-5')?.classList.remove('hidden');
  else if (step === 2) {
    const docReadonly = document.getElementById('doc_readonly');
    const mainDoc = document.getElementById('main_doc');
    if (docReadonly && mainDoc) docReadonly.value = mainDoc.value;
    document.getElementById('s2')?.classList.remove('hidden');
  }
  else if (step === 3) document.getElementById('s3')?.classList.remove('hidden');
  else if (step === 3.2) document.getElementById('s3-2')?.classList.remove('hidden');
  else if (step === 3.5) document.getElementById('s3-5')?.classList.remove('hidden');
  else if (step === 4) document.getElementById('s4')?.classList.remove('hidden');
  
  updateStepper(Math.floor(step), (step % 1 !== 0 ? 50 : 0));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStepper(s, fill) {
  for (let i = 1; i <= 4; i++) {
    const c = document.getElementById('c' + i);
    const f = document.getElementById('f' + i);
    if (c) c.className = 'circle' + (i < s ? ' done' : (i === s ? ' active' : ''));
    if (f) f.style.width = (i < s) ? '100%' : (i === s ? fill + '%' : '0%');
  }
}

function handleFile(input, side) {
  if (input.files[0]) {
    const box = document.getElementById('box-' + side);
    const label = document.getElementById('label-' + side);
    if (box) box.classList.add('active');
    if (label) {
      label.innerText = '✓ SELECIONADO';
      label.style.color = '#10b981';
    }
  }
}

function checkAceite() {
  const checkTerms = document.getElementById('checkTerms');
  if (checkTerms?.checked) {
    goTo(3.5);
  } else {
    alert('Você precisa ler e aceitar os termos para continuar.');
  }
}

function finalizarCadastro() {
  const apelidoInput = document.getElementById('apelido');
  if (apelidoInput && apelidoInput.value) {
    localStorage.setItem('vip_cadastro_apelido', apelidoInput.value);
  }
  
  const btn = document.getElementById('btn-finish');
  if (btn) {
    btn.innerText = 'ENVIANDO...';
    btn.disabled = true;
  }
  setTimeout(() => goTo(4), 2000);
}

function fazerLoginAgora() {
  const apelidoInput = document.getElementById('apelido');
  let nickname = 'Usuário';
  
  if (apelidoInput && apelidoInput.value) {
    nickname = apelidoInput.value;
    localStorage.setItem('vip_cadastro_apelido', nickname);
  }
  
  localStorage.setItem('vip_logado', 'true');
  localStorage.setItem('vip_nickname', nickname);
  window.location.href = 'pagina-inicial.html';
}

// Inicializar checklogin ao carregar página
document.addEventListener('DOMContentLoaded', checkLoginStatus);

// Logar no console
console.log('🚀 main.js carregado com sucesso!');