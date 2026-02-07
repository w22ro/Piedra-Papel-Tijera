document.addEventListener('DOMContentLoaded', () => {
    const choices = ['rock', 'paper', 'scissors'];
    const choiceNames = {
        'rock': 'Piedra',
        'paper': 'Papel',
        'scissors': 'Tijera'
    };

    let playerScore = 0;
    let computerScore = 0;

    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    const resultTextEl = document.getElementById('result-text');
    const choiceDisplayEl = document.getElementById('choice-display');
    const resetBtn = document.getElementById('reset-btn');
    const optionBtns = document.querySelectorAll('.option-btn');

    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const playerChoice = btn.getAttribute('data-choice');
            playRound(playerChoice);
        });
    });

    resetBtn.addEventListener('click', resetGame);

    function playRound(playerChoice) {
        const computerChoice = choices[Math.floor(Math.random() * choices.length)];
        const winner = getWinner(playerChoice, computerChoice);

        updateScore(winner);
        displayResult(winner, playerChoice, computerChoice);
    }

    function getWinner(p, c) {
        if (p === c) return 'draw';
        if (
            (p === 'rock' && c === 'scissors') ||
            (p === 'paper' && c === 'rock') ||
            (p === 'scissors' && c === 'paper')
        ) {
            return 'player';
        }
        return 'computer';
    }

    function updateScore(winner) {
        if (winner === 'player') {
            playerScore++;
            playerScoreEl.textContent = playerScore;
        } else if (winner === 'computer') {
            computerScore++;
            computerScoreEl.textContent = computerScore;
        }
    }

    function displayResult(winner, playerChoice, computerChoice) {
        const playerChoiceName = choiceNames[playerChoice];
        const computerChoiceName = choiceNames[computerChoice];

        choiceDisplayEl.innerHTML = `Tú: <strong>${playerChoiceName}</strong> vs PC: <strong>${computerChoiceName}</strong>`;

        resultTextEl.className = ''; 
        if (winner === 'player') {
            resultTextEl.textContent = '¡Ganaste!';
            resultTextEl.classList.add('win');
        } else if (winner === 'computer') {
            resultTextEl.textContent = '¡Perdiste!';
            resultTextEl.classList.add('lose');
        } else {
            resultTextEl.textContent = '¡Empate!';
            resultTextEl.classList.add('draw');
        }
    }

    function resetGame() {
        playerScore = 0;
        computerScore = 0;
        playerScoreEl.textContent = '0';
        computerScoreEl.textContent = '0';
        resultTextEl.textContent = '¡Empieza el juego!';
        resultTextEl.className = '';
        choiceDisplayEl.textContent = '';
    }
});
