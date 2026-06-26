// ===== Navigazione tra schermate =====
const screens = document.querySelectorAll('.screen');

function showScreen(id) {
  screens.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}

document.querySelectorAll('[data-target]').forEach(btn => {
  btn.addEventListener('click', () => showScreen(btn.dataset.target));
});

document.querySelectorAll('[data-back]').forEach(btn => {
  btn.addEventListener('click', () => showScreen('screen-home'));
});

// ===== Respirazione: semplice inspira / espira animato =====
const breatheCircle = document.getElementById('breatheCircle');
const breatheWord = document.getElementById('breatheWord');
const breatheToggle = document.getElementById('breatheToggle');

let breathing = true;
let breathPhase = 'in'; // 'in' | 'out'
let breathTimer = null;

function breathTick() {
  if (!breathing) return;
  if (breathPhase === 'in') {
    breatheCircle.classList.add('expand');
    breatheWord.textContent = 'Inspira';
    breathPhase = 'out';
  } else {
    breatheCircle.classList.remove('expand');
    breatheWord.textContent = 'Espira';
    breathPhase = 'in';
  }
}

function startBreathing() {
  breathTick();
  breathTimer = setInterval(breathTick, 4000);
}

function stopBreathing() {
  clearInterval(breathTimer);
  breathTimer = null;
}

startBreathing();

breatheToggle.addEventListener('click', () => {
  breathing = !breathing;
  if (breathing) {
    breatheToggle.textContent = 'Metti in pausa';
    startBreathing();
  } else {
    breatheToggle.textContent = 'Riprendi';
    stopBreathing();
  }
});

// Quando si torna alla home, l'animazione del respiro nella sua schermata
// continua tranquillamente in background: non serve fare nulla di speciale.

// ===== Mani: zona da premere =====
const squeezeBall = document.getElementById('squeezeBall');
const squeezeText = document.getElementById('squeezeText');
const squeezeCount = document.getElementById('squeezeCount');

const squeezePhrases = [
  'Premi qui', 'Ancora', 'Bene così', 'Lascia andare',
  'Di nuovo', 'Stringi forte', 'Va bene', 'Continua così'
];

let presses = 0;

function pressBall() {
  presses++;
  squeezeBall.classList.add('pressed');
  squeezeText.textContent = squeezePhrases[presses % squeezePhrases.length];
  squeezeCount.textContent = presses === 1 ? '1 stretta' : `${presses} strette`;
  if (navigator.vibrate) navigator.vibrate(15);
}

function releaseBall() {
  squeezeBall.classList.remove('pressed');
}

squeezeBall.addEventListener('pointerdown', pressBall);
squeezeBall.addEventListener('pointerup', releaseBall);
squeezeBall.addEventListener('pointerleave', releaseBall);

// ===== Grounding 5-4-3-2-1 =====
const groundData = [
  { num: '5', text: 'Trova 5 cose che puoi vedere intorno a te' },
  { num: '4', text: 'Trova 4 cose che puoi toccare' },
  { num: '3', text: 'Ascolta 3 suoni che riesci a sentire' },
  { num: '2', text: 'Trova 2 cose che puoi odorare' },
  { num: '1', text: 'Trova 1 cosa che puoi assaggiare, o un respiro lento' },
  { num: '✓', text: 'Sei qui. Sei al sicuro. Questo momento passerà.' },
];

const groundSteps = document.getElementById('groundSteps');
const groundPrev = document.getElementById('groundPrev');
const groundNext = document.getElementById('groundNext');
let groundIndex = 0;

groundData.forEach((step, i) => {
  const el = document.createElement('div');
  el.className = 'ground-step' + (i === 0 ? ' active' : '');
  el.dataset.index = i;
  el.innerHTML = `
    <div class="ground-step-num">${step.num}</div>
    <p class="ground-step-text">${step.text}</p>
  `;
  groundSteps.appendChild(el);
});

function renderGroundStep() {
  groundSteps.querySelectorAll('.ground-step').forEach((el, i) => {
    el.classList.toggle('active', i === groundIndex);
  });
  groundPrev.style.visibility = groundIndex === 0 ? 'hidden' : 'visible';
  groundNext.textContent = groundIndex === groundData.length - 1 ? 'Ricomincia' : 'Avanti';
}

groundNext.addEventListener('click', () => {
  if (groundIndex === groundData.length - 1) {
    groundIndex = 0;
  } else {
    groundIndex++;
  }
  renderGroundStep();
});

groundPrev.addEventListener('click', () => {
  if (groundIndex > 0) {
    groundIndex--;
    renderGroundStep();
  }
});

renderGroundStep();

// Quando si entra nella schermata di grounding, riparti sempre dal passo 1
document.querySelector('[data-target="screen-ground"]').addEventListener('click', () => {
  groundIndex = 0;
  renderGroundStep();
});

// ===== Contatto: numero salvato + messaggi rassicuranti =====
const callBtn = document.getElementById('callBtn');
const textBtn = document.getElementById('textBtn');
const editNumberBtn = document.getElementById('editNumberBtn');

const STORAGE_KEY = 'aurora-contact-number';

function loadNumber() {
  return localStorage.getItem(STORAGE_KEY) || '';
}

function applyNumber(num) {
  if (num) {
    callBtn.href = `tel:${num}`;
    textBtn.href = `sms:${num}`;
  }
}

function ensureNumber() {
  let num = loadNumber();
  if (!num) {
    openModal();
  } else {
    applyNumber(num);
  }
}

ensureNumber();
editNumberBtn.addEventListener('click', openModal);

function openModal() {
  let overlay = document.getElementById('numberModal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'numberModal';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box">
        <h3>Il tuo numero</h3>
        <p>Aurora ti scriverà o ti chiamerà su questo numero quando preme i bottoni.</p>
        <input type="tel" id="numberInput" placeholder="Es. 3331234567" value="${loadNumber()}">
        <div class="modal-actions">
          <button class="ghost-btn" id="modalCancel">Annulla</button>
          <button class="primary-btn" id="modalSave">Salva</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById('modalCancel').addEventListener('click', closeModal);
    document.getElementById('modalSave').addEventListener('click', () => {
      const val = document.getElementById('numberInput').value.trim();
      if (val) {
        localStorage.setItem(STORAGE_KEY, val);
        applyNumber(val);
      }
      closeModal();
    });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  } else {
    document.getElementById('numberInput').value = loadNumber();
  }
  overlay.classList.add('active');
}

function closeModal() {
  const overlay = document.getElementById('numberModal');
  if (overlay) overlay.classList.remove('active');
}

const reassurePhrases = [
  'Sto arrivando da te, anche solo con le parole. Respira con me.',
  'Quello che senti adesso è un attacco di panico: fa paura, ma non ti farà del male e passerà.',
  'Sei al sicuro. Il tuo corpo sta reagendo, ma non c\u2019è un pericolo reale in questo momento.',
  'Sono fiero di te per aver aperto l\u2019app. È già un passo.',
  'Conta quante volte respiri, non quanto sei spaventata.',
  'Anche se sembra eterno, di solito passa in pochi minuti.',
  'Ti voglio bene. Sto leggendo i tuoi messaggi appena posso.',
];

const reassureText = document.getElementById('reassureText');
const reassureNext = document.getElementById('reassureNext');
let reassureIndex = 0;

function showReassure() {
  reassureText.textContent = reassurePhrases[reassureIndex];
  reassureIndex = (reassureIndex + 1) % reassurePhrases.length;
}

showReassure();
reassureNext.addEventListener('click', showReassure);

// ===== Service worker per funzionamento offline =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
