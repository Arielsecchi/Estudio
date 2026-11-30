// ============ ACCESO AL SITIO (cliente) ============
// IMPORTANTE: ESTO NO ES SEGURIDAD REAL. Las credenciales viajan en el codigo
// fuente del sitio: cualquiera con un poco de curiosidad puede verlas haciendo
// "Ver fuente" o desactivando JS. Sirve solo como puerta para visitas casuales.
//
// Para AGREGAR / CAMBIAR usuarios, edita la lista ACCESS_USERS y volve a hacer
// build + push. Cada item es { name: 'usuario', password: 'contrasena' }.
const ACCESS_USERS = [
  { name: 'Ariel', password: 'Contraseña123' },
  { name: 'Flor', password: 'Contraseña123' },
];

function findUser(name){
  const n = (name || '').trim().toLowerCase();
  return ACCESS_USERS.find(u => u.name.toLowerCase() === n) || null;
}

function tryAccess(e){
  e.preventDefault();
  const nameInput = document.getElementById('auth-name').value;
  const pass = document.getElementById('auth-pass').value;
  const user = findUser(nameInput);
  const err = document.getElementById('auth-error');
  if (user && user.password === pass) {
    try { localStorage.setItem('uba-auth', user.name); } catch(e) {}
    document.body.classList.remove('locked');
    err.textContent = '';
    return false;
  }
  err.textContent = 'Nombre o contraseña incorrectos';
  // Re-disparar la animacion de shake
  err.style.animation = 'none';
  err.offsetHeight; // reflow
  err.style.animation = '';
  return false;
}

function checkAccess(){
  let saved = null;
  try { saved = localStorage.getItem('uba-auth'); } catch(e) {}
  if (saved && findUser(saved)) {
    document.body.classList.remove('locked');
    return true;
  }
  document.body.classList.add('locked');
  setTimeout(() => {
    const inp = document.getElementById('auth-name');
    if (inp) inp.focus();
  }, 50);
  return false;
}

function logout(){
  try { localStorage.removeItem('uba-auth'); } catch(e) {}
  location.reload();
}

// ============ DRAWER / MENÚ ============
function toggleDrawer(){
  document.getElementById('drawer').classList.toggle('open');
  document.getElementById('drawer-overlay').classList.toggle('open');
}
function closeDrawer(){
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('open');
}

function switchSubject(subject){
  const seccion = document.getElementById('subject-' + subject);
  // El sitio esta partido en una pagina por materia. Si la materia pedida no
  // vive en esta pagina, navegamos a la suya. M_BASE lo define cada pagina:
  // '' dentro de m/, 'm/' en el index.
  if (!seccion) {
    try { localStorage.setItem('uba-subject', subject); } catch(e) {}
    location.href = (window.M_BASE || '') + subject + '.html';
    return;
  }
  document.querySelectorAll('.subject').forEach(s => s.classList.remove('active'));
  seccion.classList.add('active');
  document.documentElement.setAttribute('data-subject', subject);
  document.querySelectorAll('.drawer-item, .drawer-subitem').forEach(it => {
    it.classList.toggle('active', it.getAttribute('data-target') === subject);
  });
  // Asegura que el grupo al que pertenece la materia activa este expandido
  const activeItem = document.querySelector('.drawer-item[data-target="' + subject + '"], .drawer-subitem[data-target="' + subject + '"]');
  if (activeItem) {
    const group = activeItem.closest('.drawer-group');
    if (group && group.classList.contains('collapsed')) {
      group.classList.remove('collapsed');
      saveCatState();
    }
    // Si es una hija, expandir tambien el wrapper de la madre
    const wrap = activeItem.closest('.drawer-item-wrap');
    if (wrap && wrap.classList.contains('collapsed')) {
      wrap.classList.remove('collapsed');
      saveSubState();
    }
  }
  try { localStorage.setItem('uba-subject', subject); } catch(e) {}
  closeDrawer();
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function toggleCat(btn){
  const group = btn.closest('.drawer-group');
  group.classList.toggle('collapsed');
  saveCatState();
}

function toggleSub(btn){
  const wrap = btn.closest('.drawer-item-wrap');
  wrap.classList.toggle('collapsed');
  saveSubState();
}

function saveCatState(){
  try {
    const stored = {};
    document.querySelectorAll('.drawer-group').forEach(g => {
      stored[g.getAttribute('data-cat')] = g.classList.contains('collapsed');
    });
    localStorage.setItem('uba-cats-collapsed', JSON.stringify(stored));
  } catch(e) {}
}

function restoreCatState(){
  try {
    const raw = localStorage.getItem('uba-cats-collapsed');
    if (!raw) return;
    const stored = JSON.parse(raw);
    document.querySelectorAll('.drawer-group').forEach(g => {
      const cat = g.getAttribute('data-cat');
      if (stored[cat]) g.classList.add('collapsed');
    });
  } catch(e) {}
}

function saveSubState(){
  try {
    const stored = {};
    document.querySelectorAll('.drawer-item-wrap').forEach(w => {
      stored[w.getAttribute('data-parent')] = w.classList.contains('collapsed');
    });
    localStorage.setItem('uba-subs-collapsed', JSON.stringify(stored));
  } catch(e) {}
}

function restoreSubState(){
  try {
    const raw = localStorage.getItem('uba-subs-collapsed');
    if (!raw) return;
    const stored = JSON.parse(raw);
    document.querySelectorAll('.drawer-item-wrap').forEach(w => {
      const slug = w.getAttribute('data-parent');
      // Por defecto colapsado (mas limpio); solo expandido si el usuario lo abrio
      if (stored[slug] === false) w.classList.remove('collapsed');
      else w.classList.add('collapsed');
    });
  } catch(e) {}
}

// ============ TEMA ============
// El botón es un sol que se vuelve luna: el dibujo cambia solo por CSS con [data-theme="dark"].
function applyTheme(theme){
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
}
function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('uba-theme', next); } catch(e) {}
  applyTheme(next);
}

// ============ SISTEMA DE QUIZ ============
window.EX = {}; // ejercicios por subject:unit
const state = {};

function registerExercises(subject, unit, list){
  window.EX[subject + '-' + unit] = list;
}

function renderQuizzes(){
  let totalBySubject = {};
  let unitsBySubject = {};
  document.querySelectorAll('.quiz-wrap').forEach(wrap => {
    const subject = wrap.getAttribute('data-subject');
    const unit = wrap.getAttribute('data-qz');
    const key = subject + '-' + unit;
    const list = window.EX[key];
    if (!list) return;
    totalBySubject[subject] = (totalBySubject[subject] || 0) + list.length;
    (unitsBySubject[subject] = unitsBySubject[subject] || []).push(unit);
    let html = '<div class="quiz-title">Ejercicios · Unidad ' + unit + '</div>';
    list.forEach((q, idx) => {
      const id = subject + '-' + unit + '-' + idx;
      html += '<div class="qex" id="qex-' + id + '">';
      html += '<div class="qex-h"><span class="qex-n">' + unit + '.' + (idx+1) + '</span></div>';
      html += '<div class="qex-st">' + q.st + '</div>';
      html += '<div class="qex-opts">';
      q.opts.forEach((o, i) => {
        html += '<button class="qex-opt" onclick="pickQ(\'' + subject + '\',\'' + unit + '\',' + idx + ',' + i + ')">' + o + '</button>';
      });
      html += '</div><div class="qex-fb-wrap"></div></div>';
    });
    wrap.innerHTML = html;
  });
  window.totalBySubject = totalBySubject;
  window.unitsBySubject = unitsBySubject;
  updateAllScores();
}

function pickQ(subject, unit, idx, picked){
  const key = subject + '-' + unit;
  const q = window.EX[key][idx];
  const correct = (picked === q.c);
  const stateKey = subject + '-' + unit + '-' + idx;
  if (state[stateKey] !== undefined) return;
  state[stateKey] = correct;

  const container = document.getElementById('qex-' + stateKey);
  const btns = container.querySelectorAll('.qex-opt');
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.c) b.classList.add('ok');
    else if (i === picked) b.classList.add('ko');
  });
  const title = correct ? '¡Correcto!' : 'Incorrecto. La correcta está en verde';
  const fbWrap = container.querySelector('.qex-fb-wrap');
  fbWrap.innerHTML = '<div class="qex-fb ' + (correct?'ok':'ko') + '"><div class="qex-fb-t">' + title + '</div><div>' + q.ex + '</div></div>';
  updateAllScores();
}

function updateAllScores(){
  // Recorre TODAS las materias que tengan ejercicios renderizados (no una lista fija).
  // Usa claves exactas subject+'-'+unit para no confundir, p.ej., "analisis" con
  // "analisis-parcial" (que comparten prefijo).
  const unitsBySubject = window.unitsBySubject || {};
  Object.keys(unitsBySubject).forEach(subject => {
    let total = 0, correct = 0, done = 0;
    unitsBySubject[subject].forEach(unit => {
      const list = window.EX[subject + '-' + unit];
      if (!list) return;
      total += list.length;
      let c = 0, d = 0;
      list.forEach((_, idx) => {
        const sk = subject + '-' + unit + '-' + idx;
        if (state[sk] !== undefined) { d++; if (state[sk]) c++; }
      });
      done += d; correct += c;
      const ssEl = document.getElementById('ss-' + subject + '-' + unit);
      if (ssEl) ssEl.textContent = d === 0 ? '' : c + '/' + list.length;
    });
    const el = document.getElementById('global-score-' + subject);
    if (el) {
      el.textContent = 'Puntaje: ' + correct + ' / ' + total + ' correctas (' + done + ' respondidas)';
    }
  });
}


// ============ HELPERS PARA EJERCICIOS ============
const F = (n,d) => '<span class="frac"><span>'+n+'</span><span>'+d+'</span></span>';
const M = s => '<span class="m">'+s+'</span>';

// ============ SISTEMA DE "REVELAR RESPUESTA" (ejercicios a resolver, sin opciones) ============
window.RV = {}; // reveals por subject:unit
function registerReveals(subject, unit, list){ window.RV[subject + '-' + unit] = list; }

function renderReveals(){
  document.querySelectorAll('.reveal-wrap').forEach(wrap => {
    const subject = wrap.getAttribute('data-subject');
    const unit = wrap.getAttribute('data-rv');
    const list = window.RV[subject + '-' + unit];
    if (!list) return;
    let html = '<div class="quiz-title rev-title">A resolver · revelá la respuesta</div>';
    list.forEach((q, idx) => {
      const id = subject + '-' + unit + '-' + idx;
      html += '<div class="rev-ex" id="rev-' + id + '">';
      html += '<div class="qex-h"><span class="qex-n">' + unit + '.' + (idx+1) + '</span></div>';
      html += '<div class="qex-st">' + q.st + '</div>';
      html += '<button class="rev-btn" onclick="revealAns(\'' + subject + '\',\'' + unit + '\',' + idx + ')">Revelar respuesta</button>';
      html += '<div class="rev-body"><div class="rev-ans"><b>Respuesta:</b> ' + q.ans + '</div>';
      if (q.sol) html += '<div class="rev-sol">' + q.sol + '</div>';
      html += '</div></div>';
    });
    wrap.innerHTML = html;
  });
}

function revealAns(subject, unit, idx){
  const el = document.getElementById('rev-' + subject + '-' + unit + '-' + idx);
  if (!el) return;
  el.classList.add('revealed');
  const btn = el.querySelector('.rev-btn');
  if (btn) btn.textContent = 'Respuesta revelada';
  if (btn) btn.disabled = true;
}

// ============ INIT ============
(function(){
  // Tema guardado (PRIMERO, asi el overlay de auth respeta dark/light)
  let saved = null;
  try { saved = localStorage.getItem('uba-theme'); } catch(e) {}
  if (saved) applyTheme(saved);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

  // Acceso al sitio (gate cliente). Si no hay sesion guardada valida, deja
  // el body con .locked y el overlay; el resto del init igual corre.
  checkAccess();

  // Estado colapsado de categorias del drawer
  restoreCatState();
  restoreSubState();

  // Cada pagina de materia declara su slug en M_SUBJECT. El index no declara
  // ninguno: ahi solo marcamos el estado del drawer y mostramos el listado.
  if (window.M_SUBJECT) {
    switchSubject(window.M_SUBJECT);
  } else {
    document.documentElement.removeAttribute('data-subject');
  }
})();

// Navegación del índice: abre details al hacer click
document.addEventListener('click', (e) => {
  if (e.target.tagName === 'A' && e.target.getAttribute('href') && e.target.getAttribute('href').startsWith('#')) {
    const id = e.target.getAttribute('href').substring(1);
    const target = document.getElementById(id);
    if (target && target.tagName === 'DETAILS') {
      target.open = true;
    }
  }
});

// Render quizzes después de cargar todo
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => { renderQuizzes(); renderReveals(); }, 100);
});


// ============ FÓRMULAS EN LaTeX (13/11/2026) ============
// <span class=tex> (en el renglón) y <div class=tex> (aparte) traen código LaTeX; las escribe build.py
// (matematica.py). KaTeX, guardado en assets/katex, se carga sólo si la página tiene alguna, y cada fórmula se
// dibuja cuando se acerca a la pantalla (las de las secciones cerradas, al abrirlas).
(function () {
  const MACROS = {
    '\\sen': '\\operatorname{sen}', '\\tg': '\\operatorname{tg}', '\\arctg': '\\operatorname{arctg}',
    '\\senh': '\\operatorname{senh}', '\\rot': '\\operatorname{rot}', '\\divg': '\\operatorname{div}',
    '\\lim': '\\operatorname*{l\\acute{\\imath}m}', '\\R': '\\mathbb{R}',
  };
  let carga = null, cssKatex = null, intentos = 0;
  function cargarKatex() {
    if (carga) return carga;
    if (intentos >= 3) return Promise.reject(new Error('katex'));
    // carpeta de KaTeX: junto a assets/ (M_ASSETS si la página la define; si no, se deduce del ícono)
    const icono = document.querySelector('link[rel="icon"]');
    const dir = new URL('katex/', window.M_ASSETS ? new URL(window.M_ASSETS, location.href) : (icono ? icono.href : location.href)).href;
    if (!cssKatex) {
      cssKatex = document.createElement('link');
      cssKatex.rel = 'stylesheet';
      cssKatex.href = dir + 'katex.min.css?v=1';
      document.head.appendChild(cssKatex);
    }
    carga = new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = dir + 'katex.min.js?v=1';
      s.onload = ok;
      s.onerror = () => { s.remove(); mal(new Error('katex')); };
      document.head.appendChild(s);
    });
    return carga;
  }

  // una fórmula aparte que no entra por poco (en el celular) se achica hasta entrar, hasta un 78 %;
  // si le falta más, queda en su tamaño y se desliza de costado dentro del recuadro
  function ajustar(el) {
    if (!el.clientWidth) return;
    el.style.fontSize = '';
    if (el.scrollWidth <= el.clientWidth + 1) return;
    const r = el.clientWidth / el.scrollWidth;
    if (r >= 0.78) el.style.fontSize = Math.floor(r * 98) + '%';
  }
  // En tres pasadas (limpiar, medir, escribir) para que no haya un reflow por cada fórmula
  function ajustarLista(lista) {
    const visibles = lista.filter((el) => el.clientWidth);
    visibles.forEach((el) => { el.style.fontSize = ''; });
    const medidas = visibles.map((el) => [el.clientWidth, el.scrollWidth]);
    visibles.forEach((el, i) => {
      const [ancho, total] = medidas[i];
      if (total <= ancho + 1) return;
      const r = ancho / total;
      if (r >= 0.78) el.style.fontSize = Math.floor(r * 98) + '%';
    });
  }
  const ajustarTodas = () => ajustarLista(Array.from(document.querySelectorAll('div.tex.tex-ok')));
  let espera = null, anchoVentana = window.innerWidth;
  // en el celular el resize también salta cuando la barra de direcciones aparece o se esconde (cambia el alto, no el ancho)
  window.addEventListener('resize', () => {
    if (window.innerWidth === anchoVentana) return;
    anchoVentana = window.innerWidth;
    clearTimeout(espera); espera = setTimeout(ajustarTodas, 200);
  });
  if (document.fonts) document.fonts.addEventListener('loadingdone', ajustarTodas);

  // KaTeX deja cortar el renglón después de cada operador; después de · o × queda feo (el factor siguiente baja
  // solo), así que ese tramo se pega con el que sigue: corta sólo después de =, +, − y las flechas
  function pegarProductos(el) {
    const raiz = el.querySelector('.katex-html');
    if (!raiz) return;
    let base = raiz.firstElementChild;
    while (base) {
      const sig = base.nextElementSibling;
      if (!sig || !base.classList.contains('base') || !sig.classList.contains('base')) { base = sig; continue; }
      let ult = base.lastElementChild, permitido = false;   // un \allowbreak escrito a mano se respeta
      while (ult && ult.classList.contains('mspace')) {
        permitido = permitido || ult.classList.contains('allowbreak');
        ult = ult.previousElementSibling;
      }
      if (!permitido && ult && ult.classList.contains('mbin') && /[⋅·×]/.test(ult.textContent)) {
        while (sig.firstChild) base.appendChild(sig.firstChild);
        sig.remove();
      } else base = sig;
    }
  }

  const pendientes = new Set();
  function dibujarYa() {
    document.documentElement.classList.remove('sin-katex');
    const hechas = [];
    pendientes.forEach((el) => {
      if (el.classList.contains('tex-ok')) return;
      if (el.tagName === 'DIV') hechas.push(el);
      const fuente = el.textContent;
      // las de aparte (div) van en tamaño grande pero como renglón: si no entran en el celular, siguen abajo
      // después de un = o un + en vez de obligar a deslizar de costado
      const aparte = el.tagName === 'DIV';
      try {
        window.katex.render((aparte ? '\\displaystyle ' : '') + fuente, el, { displayMode: false, throwOnError: false,
          strict: 'ignore', macros: Object.assign({}, MACROS) });
        pegarProductos(el);
        el.dataset.fuente = fuente;
        el.classList.add('tex-ok');
      } catch (e) { el.textContent = fuente; }
    });
    pendientes.clear();
    // medir recién con la página dibujada y las letras de KaTeX cargadas
    if (hechas.length) requestAnimationFrame(() => {
      const listo = document.fonts ? document.fonts.ready : Promise.resolve();
      listo.then(() => ajustarLista(hechas));
    });
  }
  function dibujar() {
    if (window.katex) dibujarYa();
    else cargarKatex().then(dibujarYa, () => {
      // no cargó (sin conexión, un bloqueador): se permite reintentar (hasta 3 veces, cada vez que algo pida dibujar)
      // y, mientras tanto, el código se ve normal en vez de apagado (html.sin-katex, ver template.html)
      carga = null;
      intentos++;
      document.documentElement.classList.add('sin-katex');
    });
  }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); pendientes.add(e.target); }
    });
    if (pendientes.size) dibujar();
  }, { rootMargin: '600px 0px' }) : null;

  function vigilar(raiz) {
    const els = raiz.querySelectorAll('.tex:not(.tex-ok)');
    if (!els.length) return;
    cargarKatex().catch(() => {});
    els.forEach((el) => { if (io) io.observe(el); else pendientes.add(el); });
    if (!io) dibujar();
  }

  vigilar(document.body);
  // las preguntas, sus explicaciones y el banco se arman después: se vigila lo que se va agregando
  new MutationObserver((cambios) => {
    cambios.forEach((c) => c.addedNodes.forEach((n) => {
      if (n.nodeType !== 1 || (n.parentElement && n.parentElement.closest('.tex'))) return;
      if (n.matches('.tex:not(.tex-ok)')) { cargarKatex().catch(() => {}); if (io) io.observe(n); else { pendientes.add(n); dibujar(); } }
      else vigilar(n);
    }));
  }).observe(document.body, { childList: true, subtree: true });

  // al imprimir, todas dibujadas (también las que nunca se acercaron a la pantalla)
  window.addEventListener('beforeprint', () => {
    if (!window.katex) return;
    document.querySelectorAll('.tex:not(.tex-ok)').forEach((el) => pendientes.add(el));
    dibujarYa();
  });
})();
