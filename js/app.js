/*-------------------------------- Constants --------------------------------*/
const choices = ['rock', 'paper', 'scissors'];

/*-------------------------------- Variables --------------------------------*/
let playerChoice;
let computerChoice;
let msg;

/*------------------------ Cached Element References ------------------------*/
let resultDisplayEl;

/*----------------------------- Event Listeners -----------------------------*/
document.addEventListener('DOMContentLoaded', () => {
    resultDisplayEl = document.querySelector('#result-display');
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', play);
    });
});

/*--------------------------------- Play Function ---------------------------------*/
const play = (event) => {
    getPlayerChoice(event);
    getComputerChoice();
    compare();
    render();
};

/*----------------------------- Get Player Choice --------------------------------*/
const getPlayerChoice = (event) => {
    playerChoice = event.target.id;
};

/*----------------------------- Get Computer Choice --------------------------------*/
const getComputerChoice = () => {
    const randomIndex = Math.floor(Math.random() * choices.length);
    computerChoice = choices[randomIndex];
};

/*----------------------------- Compare Choices --------------------------------*/
const compare = () => {
    if (playerChoice === computerChoice) {
        msg = 'You tied!';
    } else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        msg = 'Congrats! You win!';
    } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        msg = 'Congrats! You win!';
    } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        msg = 'Congrats! You win!';
    } else {
        msg = 'You lose! Try again?';
    }
};

/*----------------------------- Render --------------------------------*/
const render = () => {
    resultDisplayEl.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}. ${msg}`;
};
