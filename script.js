// --- ELEMENTOS DO HTML (Fase 1) ---
const sky = document.getElementById('sky');
const finalMessage = document.getElementById('final-message');
const introTitle = document.getElementById('intro-title');
const audio = document.getElementById('background-music');

// --- ELEMENTOS DO HTML (Transição) ---
const transitionScreen = document.getElementById('transition-screen');
const transitionLine1 = document.getElementById('transition-line1');
const transitionLine2 = document.getElementById('transition-line2');
const startPhase2Btn = document.getElementById('start-phase2-btn');

// --- ELEMENTOS DO HTML (Fase 2) ---
const phase2 = document.getElementById('phase-2');
const giftBox = document.getElementById('gift-box');
const promiseContainer = document.getElementById('promise-container');


// --- Sua Lista de Qualidades (Fase 1) ---
const qualities = [
    "Inteligente",
    "Linda",
    "Gentil",
    "Sou fã da sua dedicação",
    "O sorriso que desmonta",
    "Adoro conversar contigo",
    "Minha fisio favorita",
    "A Bella adormecida kkkk",
    "Por culpa sua, estou tendo um 'abalo emocional'",
    "Meu ponto fraco preferido",
    "A notificação que eu mais espero",
    "Maior fã do Chico Anízio",
    "Torço pra gente estar 'escrito nas estrelas'",
    "Não sei, mas deve ser tudo culpa da morena que esta lendo",
    "Não se cobre tanto, tu é MARAVILHOSA"
];

// --- Configurações ---
let interactionStarted = false;
let starsClicked = 0;
// ==========================================================
//  CORREÇÃO: A mensagem só aparece após CLICAR EM TODAS as estrelas
// ==========================================================
const starsNeededToShowMessage = qualities.length;
// ==========================================================


// ==========================================================
//  LÓGICA DA FASE 1 (CÉU E ESTRELAS)
// ==========================================================
qualities.forEach(quality => {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 5 + 2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.opacity = Math.random() * 0.5 + 0.5;
    star.style.animationDelay = `${Math.random() * 5}s`;
   
    // Posição aleatória
    const topPos = Math.random() * 90 + 5;
    const leftPos = Math.random() * 90 + 5;
    star.style.top = `${topPos}%`;
    star.style.left = `${leftPos}%`;

    // Cria o texto da qualidade
    const text = document.createElement('div');
    text.className = 'quality-text';
    text.innerText = quality;

    // ==========================================================
    //  CORREÇÃO: Lógica para texto não vazar na TELA
    // ==========================================================
    // Verifica LATERAIS
    if (leftPos > 75) { text.classList.add('align-text-left'); }
    else if (leftPos < 25) { text.classList.add('align-text-right'); }
   
    // Verifica FUNDO
    if (topPos > 85) { // Se a estrela está nos 15% de baixo
        text.classList.add('align-text-top');
    }
    // ==========================================================

    star.appendChild(text);
    sky.appendChild(star);

    // Evento de clique na estrela
    star.addEventListener('click', () => {
        if (!interactionStarted) {
            audio.play().catch(e => console.log("A reprodução foi bloqueada"));
            introTitle.classList.add('hidden'); // Some com o título inicial
            introTitle.classList.remove('visible');
            interactionStarted = true;
        }

        if (!star.classList.contains('clicked')) {
            star.classList.add('clicked');
            star.style.transform = 'scale(2.5)';
            star.style.boxShadow = '0 0 25px #a37dff, 0 0 40px #a37dff';
            starsClicked++;
        }

        // --- ATIVA O FINAL DA FASE 1 (Agora com a contagem correta) ---
        if (starsClicked >= starsNeededToShowMessage) {
            setTimeout(() => {
                showFinalMessage();
            }, 1000); // 1 segundo de delay após o último clique
        }
    }, { once: true });
});

function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.top = `${Math.random() * 80}%`;
    star.style.left = `-${Math.random() * 200}px`;
    const duration = Math.random() * 3 + 2;
    star.style.animationDuration = `${duration}s`;
    sky.appendChild(star);
    setTimeout(() => { star.remove(); }, duration * 1000);
}
setInterval(createShootingStar, 4000);


// ==========================================================
//  ROTEIRO DA TRANSIÇÃO (Sua ideia do "Abalo")
// ==========================================================

// 1. Mostra a mensagem romântica
function showFinalMessage() {
    finalMessage.classList.add('visible');
   
    // 2. Espera 5 segundos para ela ler (o "respiro")
    setTimeout(startTheShake, 5000);
}

// 3. O PLOT TWIST: A tela treme!
function startTheShake() {
    document.body.classList.add('shake');
   
    // 4. Espera o "shake" acabar (0.5s) e inicia a transição
    setTimeout(showTransitionScreen, 500);
}

// 5. Mostra a tela de transição do "Abalo Emocional"
function showTransitionScreen() {
    document.body.classList.remove('shake');
   
    // Esconde a Fase 1
    sky.classList.add('hidden');
    finalMessage.classList.add('hidden');
    sky.classList.remove('visible');
    finalMessage.classList.remove('visible');

    // Mostra a tela de transição
    transitionScreen.classList.add('visible');
   
    // Anima o texto, linha por linha
    setTimeout(() => { transitionLine1.style.opacity = 1; }, 500); // Linha 1 aparece
    setTimeout(() => { transitionLine2.style.opacity = 1; }, 2000); // Linha 2 aparece
    setTimeout(() => { startPhase2Btn.style.opacity = 1; }, 3500); // Botão aparece
}

// ==========================================================
//  LÓGICA DA FASE 2 (A CAIXA DE PROMESSAS)
// ==========================================================

// 6. O que acontece quando clica no botão "Clique para descobrir"
startPhase2Btn.addEventListener('click', () => {
    transitionScreen.classList.remove('visible');
    transitionScreen.classList.add('hidden');
   
    phase2.classList.add('visible');
});

// 7. O que acontece quando clica na caixa de presente
giftBox.addEventListener('click', () => {
    giftBox.classList.add('opened'); // Ativa a animação do CSS
    promiseContainer.classList.add('show-items'); // Ativa a animação das promessas
   
    // Remove o clique da caixa para não animar de novo
    giftBox.style.pointerEvents = 'none';
}, { once: true });

// ==========================================================
//  LÓGICA DA FASE 2 (COM EPÍLOGO)
// ==========================================================

// 6. O que acontece quando clica no botão "Clique para descobrir"
startPhase2Btn.addEventListener('click', () => {
    transitionScreen.classList.remove('visible');
    transitionScreen.classList.add('hidden');
   
    phase2.classList.add('visible');
});

// 7. O que acontece quando clica na caixa de presente (VERSÃO ATUALIZADA)
giftBox.addEventListener('click', () => {
    giftBox.classList.add('opened'); // Ativa a animação do CSS
    promiseContainer.classList.add('show-items'); // Ativa a animação das promessas
    giftBox.style.pointerEvents = 'none';
   
    // --- INÍCIO DA NOVA LÓGICA DO EPÍLOGO ---
    // Espera 15 segundos (para ela ler as promessas)
    // Se achar 15s muito, pode diminuir para 10000 (10s)
    setTimeout(startEpilogue, 10000);
    // --- FIM DA NOVA LÓGICA ---
   
}, { once: true });


// 8. FUNÇÕES NOVAS DO EPÍLOGO
function startEpilogue() {
    // Pega a Fase 2 e o novo Epílogo
    const epilogueScreen = document.getElementById('epilogue-screen');
   
    // Some com a Fase 2 (constelação, caixa, etc.)
    phase2.classList.remove('visible');
    phase2.classList.add('hidden');
   
    // Mostra a tela do Epílogo
    epilogueScreen.classList.add('visible');
   
    // Mostra as linhas, uma de cada vez
    setTimeout(() => { document.getElementById('epilogue-line1').style.opacity = 1; }, 500);
    setTimeout(() => { document.getElementById('epilogue-line2').style.opacity = 1; }, 3000); // 2.5s depois
   
    // Fade out final de tudo (música e tela)
    setTimeout(finalFadeOut, 7000); // 4s depois da última linha
}

function finalFadeOut() {
    // Fade out da música
    let vol = audio.volume;
    const fadeOutInterval = setInterval(() => {
        // Reduz o volume em 10% a cada 300ms (3 segundos de fade)
        if (vol > 0.1) {
            vol -= 0.1;
        } else {
            vol = 0;
            clearInterval(fadeOutInterval);
            audio.pause();
        }
        audio.volume = vol;
    }, 300);
   
    // Fade out da tela
    document.body.style.transition = "opacity 3s ease";
    document.body.style.opacity = 0;
}
