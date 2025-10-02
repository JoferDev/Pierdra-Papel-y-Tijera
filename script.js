// Elementos del DOM
const choiceBtns = document.querySelectorAll('.choice-btn');
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const playerChoiceEl = document.getElementById('playerChoice');
const computerChoiceEl = document.getElementById('computerChoice');
const resultMessageEl = document.getElementById('resultMessage');
const resetBtn = document.getElementById('resetBtn');

// Variables del juego
let playerScore = 0;
let computerScore = 0;

// Mapeo de emojis
const choiceEmojis = {
    piedra: '✊',
    papel: '✋',
    tijera: '✌️'
};

// Opciones disponibles
const choices = ['piedra', 'papel', 'tijera'];

// Event listeners para los botones de elección
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const playerChoice = btn.dataset.choice;
        playRound(playerChoice);
    });
});

// Event listener para el botón de reset
resetBtn.addEventListener('click', resetGame);

// Función principal del juego
function playRound(playerChoice) {
    // Generar elección de la computadora
    const computerChoice = getComputerChoice();
    
    // Mostrar las elecciones con animación
    showChoices(playerChoice, computerChoice);
    
    // Determinar el ganador
    const result = determineWinner(playerChoice, computerChoice);
    
    // Actualizar puntuación
    updateScore(result);
    
    // Mostrar resultado
    setTimeout(() => {
        displayResult(result, playerChoice, computerChoice);
    }, 500);
}

// Obtener elección aleatoria de la computadora
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Mostrar las elecciones con animación
function showChoices(playerChoice, computerChoice) {
    // Animación de selección
    playerChoiceEl.classList.add('animate');
    computerChoiceEl.classList.add('animate');
    
    // Mostrar signos de interrogación temporalmente
    playerChoiceEl.textContent = '❓';
    computerChoiceEl.textContent = '❓';
    
    // Mostrar las elecciones después de la animación
    setTimeout(() => {
        playerChoiceEl.textContent = choiceEmojis[playerChoice];
        computerChoiceEl.textContent = choiceEmojis[computerChoice];
        playerChoiceEl.classList.remove('animate');
        computerChoiceEl.classList.remove('animate');
    }, 300);
}

// Determinar el ganador
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }
    
    if (
        (playerChoice === 'piedra' && computerChoice === 'tijera') ||
        (playerChoice === 'papel' && computerChoice === 'piedra') ||
        (playerChoice === 'tijera' && computerChoice === 'papel')
    ) {
        return 'win';
    }
    
    return 'lose';
}

// Actualizar puntuación
function updateScore(result) {
    if (result === 'win') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        animateScore(playerScoreEl);
    } else if (result === 'lose') {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        animateScore(computerScoreEl);
    }
}

// Animar el marcador
function animateScore(element) {
    element.style.transform = 'scale(1.3)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Mostrar el resultado
function displayResult(result, playerChoice, computerChoice) {
    // Remover clases anteriores
    resultMessageEl.classList.remove('win', 'lose', 'tie');
    
    let message = '';
    
    if (result === 'win') {
        message = '🎉 ¡Ganaste esta ronda!';
        resultMessageEl.classList.add('win');
    } else if (result === 'lose') {
        message = '😢 La computadora ganó esta ronda';
        resultMessageEl.classList.add('lose');
    } else {
        message = '🤝 ¡Es un empate!';
        resultMessageEl.classList.add('tie');
    }
    
    resultMessageEl.textContent = message;
}

// Reiniciar el juego
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    playerChoiceEl.textContent = '❓';
    computerChoiceEl.textContent = '❓';
    resultMessageEl.textContent = '¡Elige tu jugada!';
    resultMessageEl.classList.remove('win', 'lose', 'tie');
    
    // Animación de reset
    resetBtn.textContent = '✅ Reiniciado';
    setTimeout(() => {
        resetBtn.textContent = 'Reiniciar Marcador';
    }, 1000);
}