const c = console.log.bind(document);

c("Hello, World!");

// track the players score
let humanScore = 0;
let computerScore = 0;

// get the computer choice
function getComputerChoice() {
  // get a random number between 1 and 3
  let num = Math.floor(Math.random() * 3 + 1);

  // return a random computer choice based on random number
  return num === 1 ? "paper" : num === 2 ? "rock" : "scissors";
}

// c(getComputerChoice());

// get the human choice
function getHumanChoice() {
  return prompt("Enter rock, paper or scissors", "paper").toLowerCase();
}

// single round play

function playRound(humanChoice, computerChoice) {
  // paper vs rock, human wins
  if (
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    c(
      `You: ${humanChoice}\nComp: ${computerChoice}\nYou win! Paper beats Rock!`
    );
    humanScore++;
  }

  // paper vs scissors, comp wins
  else if (
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    c(
      `You: ${humanChoice}\nComp: ${computerChoice}\nComp wins! Scissors beats Paper!`
    );
    computerScore++;
  }

  // all other case: human === comp, draw
  else {
    c(`You: ${humanChoice}\nComp: ${computerChoice}\nDraw!`);
  }
}

// playRound(humanChoice, computerChoice);

// play 5 rounds
function playGame() {
  //  call playRound 5 times
  let winner;

  let humanChoice = getHumanChoice();
  let computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);

  humanChoice = getHumanChoice();
  computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);
  humanChoice = getHumanChoice();

  computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);
  humanChoice = getHumanChoice();

  computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);
  humanChoice = getHumanChoice();

  computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);

  winner =
    humanScore > computerScore
      ? "You win the game!"
      : "Computer wins the game!";

  c(`Human score: ${humanScore} | Computer score: ${computerScore}\n${winner}`);
}

playGame();
