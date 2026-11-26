// ============================================
// CYBERCIRCUIT
// INTERACTIVE SYSTEM
// ============================================


// ============================================
// 1. NAVEGAÇÃO
// ============================================

const navButtons = document.querySelectorAll(".nav-button");
const pages = document.querySelectorAll(".page");

function navigateTo(pageName) {

    // Esconde todas as páginas
    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    // Desativa todos os botões do menu
    navButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    // Ativa a página escolhida
    const page = document.getElementById(pageName);

    if (page) {
        page.classList.add("active");
    }

    // Destaca o botão selecionado
    const button = document.querySelector(
        `[data-page="${pageName}"]`
    );

    if (button) {
        button.classList.add("active");
    }

    // Vai para o topo
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Clique no menu
navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        navigateTo(button.dataset.page);

    });

});


// Botões com data-go
document.querySelectorAll("[data-go]").forEach(function(button) {

    button.addEventListener("click", function() {

        navigateTo(button.dataset.go);

    });

});


// ============================================
// 2. SISTEMA DE XP
// ============================================

// Recupera os dados salvos
let xp = Number(localStorage.getItem("cyberXP")) || 0;

let completedMissions = JSON.parse(
    localStorage.getItem("cyberMissions") || "[]"
);

let unlockedSkills = JSON.parse(
    localStorage.getItem("cyberSkills") || "[]"
);


// Atualiza o dashboard
function updateStats() {

    const xpElement = document.getElementById("xp");
    const completedElement = document.getElementById("completed");
    const skillsElement = document.getElementById("skills");

    const xpBar = document.getElementById("xpBar");
    const xpNext = document.getElementById("xpNext");

    const missionProgress = document.getElementById(
        "missionProgress"
    );

    const level = Math.floor(xp / 100) + 1;

    const currentLevelXP = xp % 100;

    const remainingXP = 100 - currentLevelXP;

    const progress = currentLevelXP;

    xpElement.textContent = xp;

    completedElement.textContent = completedMissions.length;

    skillsElement.textContent = unlockedSkills.length;

    xpBar.style.width = progress + "%";

    xpNext.textContent = remainingXP + " XP TO LEVEL UP";

    missionProgress.textContent =
        Math.round((completedMissions.length / 12) * 100) + "%";

    // Atualiza o perfil
    const userLevel = document.querySelector(".user-data span");

    if (userLevel) {
        userLevel.textContent = "LEVEL " +
            String(level).padStart(2, "0") +
            " · " +
            getRank(level);
    }

}


// Define o nível do usuário
function getRank(level) {

    if (level >= 10) {
        return "ELITE";
    }

    if (level >= 5) {
        return "OPERATIVE";
    }

    if (level >= 3) {
        return "APPRENTICE";
    }

    return "RECRUIT";

}


// Salva o progresso
function saveProgress() {

    localStorage.setItem("cyberXP", xp);

    localStorage.setItem(
        "cyberMissions",
        JSON.stringify(completedMissions)
    );

    localStorage.setItem(
        "cyberSkills",
        JSON.stringify(unlockedSkills)
    );

}


// Adiciona XP
function addXP(amount) {

    const oldLevel = Math.floor(xp / 100) + 1;

    xp += amount;

    const newLevel = Math.floor(xp / 100) + 1;

    updateStats();

    saveProgress();

    if (newLevel > oldLevel) {

        addActivity(
            "LEVEL UP!",
            "Você alcançou o nível " + newLevel,
            "purple-marker"
        );

        alert(
            "LEVEL UP! 🎉\n\n" +
            "Você alcançou o nível " + newLevel + "!"
        );

    }

}


// ============================================
// 3. ACTIVITY LOG
// ============================================

function addActivity(title, description, markerColor) {

    const activityList = document.getElementById("activityList");

    const entry = document.createElement("div");

    entry.className = "activity-entry";

    entry.innerHTML = `
        <span class="activity-marker ${markerColor}"></span>

        <div>
            <strong>${title}</strong>
            <small>${description}</small>
        </div>

        <time>NOW</time>
    `;

    activityList.prepend(entry);

}


// ============================================
// 4. SISTEMA DE MISSÕES
// ============================================

const missions = {

    network: {

        title: "Operation: First Contact",

        xp: 100,

        skill: "Networking",

        description:
            "Antes de aprender cybersecurity, você precisa " +
            "entender como computadores se comunicam.",

        lesson: `
            <h3>📡 Fundamentos de redes</h3>

            <ul>
                <li>Uma rede conecta dispositivos para compartilhar informações.</li>
                <li>IP é um endereço utilizado para identificar dispositivos em uma rede.</li>
                <li>Um roteador encaminha informações entre redes.</li>
                <li>DNS ajuda a traduzir nomes de domínio em endereços IP.</li>
            </ul>

            <br>

            <strong>Exemplo:</strong>

            <p>
                Quando você acessa google.com, o DNS ajuda seu
                dispositivo a encontrar o endereço IP correspondente.
            </p>
        `,

        question:
            "Qual é a função principal do DNS?",

        answers: [
            "Criptografar todos os arquivos do computador",
            "Traduzir nomes de domínio em endereços IP",
            "Aumentar a memória RAM",
            "Desligar o roteador"
        ],

        correct: 1,

        explanation:
            "O DNS funciona como um sistema que ajuda a encontrar " +
            "o endereço IP correspondente a um nome de domínio."

    },


    linux: {

        title: "Operation: Ghost Shell",

        xp: 150,

        skill: "Linux",

        description:
            "Conheça o terminal e aprenda a interagir com um sistema Linux.",

        lesson: `
            <h3>💻 Introdução ao Linux</h3>

            <ul>
                <li>Linux é um sistema operacional muito utilizado em servidores.</li>
                <li>O terminal permite executar comandos através de texto.</li>
                <li>Comandos são instruções que o sistema interpreta.</li>
            </ul>

            <br>

            <strong>Primeiros comandos:</strong>

            <p><code>whoami</code> — mostra o usuário atual.</p>

            <p><code>pwd</code> — mostra o diretório atual.</p>

            <p><code>ls</code> — lista arquivos e pastas.</p>

            <p><code>clear</code> — limpa o terminal.</p>
        `,

        question:
            "Qual comando mostra o diretório atual?",

        answers: [
            "whoami",
            "clear",
            "pwd",
            "exit"
        ],

        correct: 2,

        explanation:
            "pwd significa Print Working Directory. " +
            "Ele mostra em qual diretório você está."

    },


    web: {

        title: "Operation: Web Hunter",

        xp: 200,

        skill: "Web Security",

        description:
            "Entenda como o navegador e os servidores se comunicam.",

        lesson: `
            <h3>🌐 Como a web funciona?</h3>

            <ul>
                <li>O navegador envia uma requisição HTTP.</li>
                <li>O servidor recebe a requisição.</li>
                <li>O servidor processa e envia uma resposta.</li>
                <li>O navegador interpreta a resposta.</li>
            </ul>

            <br>

            <strong>Alguns códigos HTTP:</strong>

            <p><code>200</code> — sucesso.</p>

            <p><code>404</code> — recurso não encontrado.</p>

            <p><code>403</code> — acesso proibido.</p>

            <p><code>500</code> — erro interno do servidor.</p>
        `,

        question:
            "O que significa HTTP 404?",

        answers: [
            "Acesso autorizado",
            "Servidor funcionando perfeitamente",
            "Recurso não encontrado",
            "Internet desconectada"
        ],

        correct: 2,

        explanation:
            "HTTP 404 significa que o recurso solicitado " +
            "não foi encontrado no servidor."

    },


    privacy: {

        title: "Operation: Digital Footprint",

        xp: 100,

        skill: "Privacy",

        description:
            "Aprenda a proteger sua identidade e seus dados na internet.",

        lesson: `
            <h3>🛡️ Privacidade digital</h3>

            <ul>
                <li>Use senhas fortes e únicas.</li>
                <li>Ative autenticação de dois fatores.</li>
                <li>Não compartilhe códigos de autenticação.</li>
                <li>Verifique links antes de clicar.</li>
                <li>Evite compartilhar dados sensíveis sem necessidade.</li>
            </ul>

            <br>

            <strong>Regra de ouro:</strong>

            <p>
                Nunca forneça suas credenciais em páginas
                suspeitas ou links desconhecidos.
            </p>
        `,

        question:
            "Qual prática melhora a segurança de uma conta?",

        answers: [
            "Usar a mesma senha em todos os sites",
            "Compartilhar códigos de login",
            "Ativar autenticação de dois fatores",
            "Desativar atualizações"
        ],

        correct: 2,

        explanation:
            "A autenticação de dois fatores adiciona " +
            "uma camada extra de segurança."

    }

};


// ============================================
// 5. MODAL DAS MISSÕES
// ============================================

const modalOverlay = document.getElementById("modalOverlay");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById(
    "modalDescription"
);

const modalContent = document.getElementById("modalContent");

const modalKicker = document.getElementById("modalKicker");

const modalAction = document.getElementById("modalAction");

const modalClose = document.getElementById("modalClose");

let currentMission = null;

let currentPhase = "lesson";


// Abre a missão
function openMission(missionId) {

    const mission = missions[missionId];

    if (!mission) {
        return;
    }

    currentMission = missionId;

    currentPhase = "lesson";

    modalKicker.textContent = "MISSION BRIEFING";

    modalTitle.textContent = mission.title;

    modalDescription.textContent = mission.description;

    modalContent.innerHTML = mission.lesson;

    modalAction.textContent = "START KNOWLEDGE TEST →";

    modalOverlay.classList.add("show");

}


// Botões das missões
document.querySelectorAll("[data-mission]").forEach(function(button) {

    button.addEventListener("click", function() {

        openMission(button.dataset.mission);

    });

});


// Fecha modal
modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", function(event) {

    if (event.target === modalOverlay) {
        closeModal();
    }

});


function closeModal() {

    modalOverlay.classList.remove("show");

}


// ============================================
// 6. QUIZ
// ============================================

modalAction.addEventListener("click", function() {

    if (!currentMission) {
        return;
    }

    const mission = missions[currentMission];

    // Primeira fase: aula
    if (currentPhase === "lesson") {

        currentPhase = "quiz";

        showQuiz(mission);

        return;

    }

    // Segunda fase: resposta
    if (currentPhase === "quiz") {

        checkAnswer(mission);

    }

});


function showQuiz(mission) {

    modalKicker.textContent = "KNOWLEDGE TEST";

    modalTitle.textContent = "Test your knowledge";

    modalDescription.textContent = mission.question;

    let answerHTML = "";

    mission.answers.forEach(function(answer, index) {

        answerHTML += `
            <label class="quiz-answer">

                <input type="radio" name="quizAnswer" value="${index}">

                <span>${answer}</span>

            </label>
        `;

    });

    modalContent.innerHTML = answerHTML;

    modalAction.textContent = "SUBMIT ANSWER →";

}


function checkAnswer(mission) {

    const selected = document.querySelector(
        'input[name="quizAnswer"]:checked'
    );

    if (!selected) {

        alert("Escolha uma resposta primeiro!");

        return;

    }

    const answer = Number(selected.value);

    const correct = answer === mission.correct;

    if (correct) {

        finishMission(currentMission);

        modalKicker.textContent = "MISSION COMPLETED";

        modalTitle.textContent = "Excellent work!";

        modalDescription.textContent =
            "Você acertou e concluiu a missão.";

        modalContent.innerHTML = `
            <h3 style="color: var(--green)">
                ✓ Resposta correta!
            </h3>

            <p>${mission.explanation}</p>

            <br>

            <p>
                <strong>Recompensa:</strong>
                +${mission.xp} XP
            </p>

            <p>
                <strong>Skill desbloqueada:</strong>
                ${mission.skill}
            </p>
        `;

        modalAction.textContent = "CONTINUE →";

        currentPhase = "completed";

    } else {

        modalKicker.textContent = "TEST FAILED";

        modalTitle.textContent = "Not quite!";

        modalDescription.textContent =
            "Não tem problema errar. É assim que você aprende.";

        modalContent.innerHTML = `
            <h3>💡 Dica</h3>

            <p>${mission.explanation}</p>

            <br>

            <p>
                Volte ao conteúdo da aula e tente novamente.
            </p>
        `;

        modalAction.textContent = "TRY AGAIN →";

        currentPhase = "retry";

    }

}


// Finaliza missão
function finishMission(missionId) {

    const mission = missions[missionId];

    // Evita receber XP duas vezes
    if (completedMissions.includes(missionId)) {

        addActivity(
            "Mission revisited",
            mission.title,
            "blue-marker"
        );

        return;

    }

    completedMissions.push(missionId);

    if (!unlockedSkills.includes(mission.skill)) {

        unlockedSkills.push(mission.skill);

    }

    addXP(mission.xp);

    saveProgress();

    updateStats();

    addActivity(
        "Mission completed",
        mission.title + " · +" + mission.xp + " XP",
        "green-marker"
    );

}


// Fase de tentar novamente
modalAction.addEventListener("click", function() {

    if (currentPhase === "retry") {

        showQuiz(missions[currentMission]);

    }

    if (currentPhase === "completed") {

        closeModal();

    }

});


// ============================================
// 7. SCANNER SIMULADO
// ============================================

const scanButton = document.getElementById("scanButton");

const scanner = document.querySelector(".scanner");

const scanStatus = document.getElementById("scanStatus");

let scanning = false;


scanButton.addEventListener("click", function() {

    if (scanning) {
        return;
    }

    scanning = true;

    scanner.classList.add("scanning");

    scanStatus.textContent = "SCANNING";

    scanButton.innerHTML = `
        <span>SCANNING SIMULATION...</span>
        <span>⌕</span>
    `;

    addActivity(
        "Scanner started",
        "Simulação de análise inicial",
        "blue-marker"
    );

    setTimeout(function() {

        scanner.classList.remove("scanning");

        scanStatus.textContent = "COMPLETE";

        scanButton.innerHTML = `
            <span>SCAN COMPLETE</span>
            <span>✓</span>
        `;

        scanning = false;

        addActivity(
            "Scan completed",
            "Nenhuma ameaça simulada detectada",
            "green-marker"
        );

        alert(
            "SCAN COMPLETED!\n\n" +
            "Simulação finalizada.\n" +
            "Nenhuma ameaça foi detectada."
        );

    }, 3000);

});


// ============================================
// 8. DESAFIO DIÁRIO
// ============================================

const challengeButton = document.getElementById(
    "challengeButton"
);

challengeButton.addEventListener("click", function() {

    const answer = prompt(
        "DESAFIO DE DNS\n\n" +
        "Qual é a função do DNS?\n\n" +
        "A) Traduz nomes de domínio em IP\n" +
        "B) Aumentar a velocidade do computador\n" +
        "C) Criptografar o teclado\n" +
        "D) Controlar a memória RAM"
    );

    if (answer === null) {
        return;
    }

    const normalized = answer.trim().toLowerCase();

    if (
        normalized === "a" ||
        normalized === "1"
    ) {

        alert(
            "CORRETO! 🎉\n\n" +
            "DNS ajuda a resolver nomes de domínio " +
            "em endereços IP.\n\n" +
            "+50 XP"
        );

        addXP(50);

        addActivity(
            "Daily challenge completed",
            "DNS fundamentals · +50 XP",
            "orange-marker"
        );

    } else {

        alert(
            "Resposta incorreta.\n\n" +
            "Dica: o DNS ajuda seu navegador a encontrar " +
            "o endereço do site."
        );

    }

});


// ============================================
// 9. TERMINAL EDUCACIONAL
// ============================================

const terminalInput = document.getElementById("terminalInput");

const terminalScreen = document.getElementById("terminalScreen");

const terminalSubmit = document.getElementById("terminalSubmit");


// Escreve texto no terminal
function terminalWrite(text, color = "") {

    const line = document.createElement("div");

    line.style.marginTop = "6px";

    if (color) {
        line.style.color = color;
    }

    line.textContent = text;

    terminalScreen.appendChild(line);

    terminalScreen.scrollTop = terminalScreen.scrollHeight;

}


// Executa comando simulado
function executeCommand(command) {

    const cmd = command.trim().toLowerCase();

    if (!cmd) {
        return;
    }

    terminalWrite(
        "rookie@cc:~$ " + command,
        "#7bff6b"
    );


    switch (cmd) {

        case "help":

            terminalWrite(
                "COMMANDS: help, about, whoami, pwd, ls, clear, date, echo, ip"
            );

            break;


        case "about":

            terminalWrite(
                "CyberCircuit Training Shell v1.0"
            );

            terminalWrite(
                "Simulated terminal for cybersecurity education."
            );

            break;


        case "whoami":

            terminalWrite(
                "cyberrookie"
            );

            break;


        case "pwd":

            terminalWrite(
                "/home/cyberrookie"
            );

            break;


        case "ls":

            terminalWrite(
                "academy  labs  missions  notes.txt"
            );

            break;


        case "date":

            terminalWrite(
                new Date().toLocaleString("pt-BR")
            );

            break;


        case "clear":

            terminalScreen.innerHTML = "";

            break;


        case "ip":

            terminalWrite(
                "SIMULATED IP: 192.168.1.10"
            );

            terminalWrite(
                "This is example data from the training environment."
            );

            break;


        default:

            if (cmd.startsWith("echo ")) {

                terminalWrite(
                    command.substring(5)
                );

            } else {

                terminalWrite(
                    "Command not found: " + command
                );

                terminalWrite(
                    "Type help to view available commands.",
                    "#ffad57"
                );

            }

    }

}


// Executar pelo botão
terminalSubmit.addEventListener("click", function() {

    executeCommand(terminalInput.value);

    terminalInput.value = "";

    terminalInput.focus();

});


// Executar pressionando Enter
terminalInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        executeCommand(terminalInput.value);

        terminalInput.value = "";

    }

});


// Botões de comandos rápidos
document.querySelectorAll(".quick-command").forEach(function(button) {

    button.addEventListener("click", function() {

        const command = button.dataset.command;

        executeCommand(command);

        terminalInput.focus();

    });

});


// ============================================
// 10. TOOL ARSENAL
// ============================================

const toolInformation = {

    nmap: {
        title: "Nmap",
        text:
            "Nmap é uma ferramenta de descoberta e auditoria " +
            "de redes. Profissionais utilizam para entender " +
            "serviços disponíveis em sistemas autorizados."
    },

    wireshark: {
        title: "Wireshark",
        text:
            "Wireshark permite observar e analisar pacotes " +
            "de rede. É muito útil para entender protocolos " +
            "e diagnosticar problemas."
    },

    linux: {
        title: "Linux",
        text:
            "Linux é um sistema operacional presente em " +
            "servidores, dispositivos e ambientes de segurança. " +
            "Aprender seu terminal é uma habilidade fundamental."
    },

    burp: {
        title: "Burp Suite",
        text:
            "Burp Suite é utilizado para analisar e testar " +
            "a segurança de aplicações web em ambientes " +
            "autorizados de treinamento."
    }

};


document.querySelectorAll("[data-tool]").forEach(function(button) {

    button.addEventListener("click", function() {

        const tool = toolInformation[button.dataset.tool];

        alert(
            tool.title + "\n\n" + tool.text
        );

    });

});


// ============================================
// 11. ALERTAS
// ============================================

document.getElementById("alertButton").addEventListener(
    "click",
    function() {

        alert(
            "SYSTEM NOTIFICATIONS\n\n" +
            "• Ambiente seguro ativado.\n" +
            "• Treinamento disponível.\n" +
            "• Nenhuma notificação pendente."
        );

    }
);


// ============================================
// 12. INICIALIZAÇÃO
// ============================================

updateStats();

console.log("CyberCircuit initialized.");

console.log("Training environment online.");

console.log("Ethical learning mode active.");