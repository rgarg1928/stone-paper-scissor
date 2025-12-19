document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const gameModeSelector = document.getElementById('game-mode-selector');
    const gameContainer = document.getElementById('game-container');
    const singlePlayerBtn = document.getElementById('single-player-btn');
    const multiplayerBtn = document.getElementById('multiplayer-btn');
    const changeModeBtn = document.getElementById('change-mode-btn');
    
    const player1ScoreSpan = document.getElementById('player1-score-value');
    const player2ScoreSpan = document.getElementById('player2-score-value');
    const player2Label = document.getElementById('player2-label');
    const player2ChoiceDisplay = document.getElementById('player2-choice-display');
    
    const resultDiv = document.querySelector('.result p');
    const player1ChoiceSpan = document.getElementById('player1-choice');
    const player2ChoiceSpan = document.getElementById('player2-choice');
    const playerTurnDiv = document.getElementById('player-turn');
    
    const resetBtn = document.getElementById('reset-btn');
    const player1ScoreDiv = document.getElementById('player1-score');
    const player2ScoreDiv = document.getElementById('player2-score');
    const confettiContainer = document.getElementById('confetti-container');
    
    // Game state
    let gameMode = null; // 'single' or 'multiplayer'
    let player1Score = 0;
    let player2Score = 0;
    let currentPlayer = 1;
    let player1Selection = null;
    let player2Selection = null;
    
    // Choices
    const choices = ['stone', 'paper', 'scissors'];
    const choiceEmojis = {
        'stone': '✊ Stone',
        'paper': '✋ Paper',
        'scissors': '✌️ Scissors'
    };
    
    // Initialize game
    function initGame(mode) {
        gameMode = mode;
        gameModeSelector.style.display = 'none';
        gameContainer.style.display = 'block';
        
        if (mode === 'single') {
            player2Label.textContent = 'Computer';
            player2ChoiceDisplay.textContent = 'Computer:';
        } else {
            player2Label.textContent = 'Player 2';
            player2ChoiceDisplay.textContent = 'Player 2:';
        }
        
        resetGame();
    }
    
    // Get computer choice
    function getComputerChoice() {
        const randomIndex = Math.floor(Math.random() * 3);
        return choices[randomIndex];
    }
    
    // Determine winner
    function determineWinner(choice1, choice2) {
        if (choice1 === choice2) {
            return 'draw';
        }
        
        if (
            (choice1 === 'stone' && choice2 === 'scissors') ||
            (choice1 === 'paper' && choice2 === 'stone') ||
            (choice1 === 'scissors' && choice2 === 'paper')
        ) {
            return 'player1';
        } else {
            return 'player2';
        }
    }
    
    // Trigger confetti
    function triggerConfetti() {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff']
        });
    }
    
    // Reset animations
    function resetAnimations() {
        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.classList.remove('winner-choice', 'loser-choice');
        });
        
        player1ScoreDiv.classList.remove('winner');
        player2ScoreDiv.classList.remove('winner');
        resultDiv.classList.remove('win', 'lose', 'draw');
    }
    
    // Update game state
    function updateGame() {
        resetAnimations();
        
        // Show selections
        player1ChoiceSpan.textContent = player1Selection ? choiceEmojis[player1Selection] : 'Waiting...';
        player2ChoiceSpan.textContent = player2Selection ? choiceEmojis[player2Selection] : 'Waiting...';
        
        if (!player1Selection || !player2Selection) return;
        
        const winner = determineWinner(player1Selection, player2Selection);
        
        if (winner === 'draw') {
            resultDiv.textContent = "It's a draw!";
            resultDiv.classList.add('draw');
        } else if (winner === 'player1') {
            player1Score++;
            player1ScoreSpan.textContent = player1Score;
            resultDiv.textContent = `Player 1 wins! ${player1Selection} beats ${player2Selection}`;
            resultDiv.classList.add('win');
            player1ScoreDiv.classList.add('winner');
            if (gameMode === 'single') triggerConfetti();
        } else {
            player2Score++;
            player2ScoreSpan.textContent = player2Score;
            resultDiv.textContent = gameMode === 'single' 
                ? `Computer wins! ${player2Selection} beats ${player1Selection}`
                : `Player 2 wins! ${player2Selection} beats ${player1Selection}`;
            resultDiv.classList.add('lose');
            player2ScoreDiv.classList.add('winner');
            if (gameMode === 'multiplayer') triggerConfetti();
        }
        
        // Reset selections for next round
        setTimeout(() => {
            player1Selection = null;
            player2Selection = null;
            currentPlayer = 1;
            updatePlayerTurn();
            player1ChoiceSpan.textContent = 'Waiting...';
            player2ChoiceSpan.textContent = 'Waiting...';
        }, 2000);
    }
    
    // Update player turn display
    function updatePlayerTurn() {
        if (gameMode === 'single' || currentPlayer === 1) {
            playerTurnDiv.textContent = "Player 1's Turn";
            playerTurnDiv.className = "player-turn";
        } else {
            playerTurnDiv.textContent = "Player 2's Turn";
            playerTurnDiv.className = "player-turn player2";
        }
    }
    
    // Reset game
    function resetGame() {
        player1Score = 0;
        player2Score = 0;
        player1ScoreSpan.textContent = '0';
        player2ScoreSpan.textContent = '0';
        player1Selection = null;
        player2Selection = null;
        currentPlayer = 1;
        
        resultDiv.textContent = 'Make your move!';
        player1ChoiceSpan.textContent = 'Waiting...';
        player2ChoiceSpan.textContent = 'Waiting...';
        
        resetAnimations();
        updatePlayerTurn();
    }
    
    // Change game mode
    function changeGameMode() {
        gameContainer.style.display = 'none';
        gameModeSelector.style.display = 'block';
        gameMode = null;
    }
    
    // Event listeners
    singlePlayerBtn.addEventListener('click', () => initGame('single'));
    multiplayerBtn.addEventListener('click', () => initGame('multiplayer'));
    changeModeBtn.addEventListener('click', changeGameMode);
    resetBtn.addEventListener('click', resetGame);
    
    // Choice buttons
    document.querySelectorAll('.choice-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (gameMode === 'single') {
                // Single player mode
                player1Selection = button.id;
                player2Selection = getComputerChoice();
                updateGame();
            } else {
                // Multiplayer mode
                if (currentPlayer === 1) {
                    player1Selection = button.id;
                    currentPlayer = 2;
                    updatePlayerTurn();
                } else {
                    player2Selection = button.id;
                    updateGame();
                }
            }
        });
    });
    
    // Initialize player turn display
    updatePlayerTurn();
});