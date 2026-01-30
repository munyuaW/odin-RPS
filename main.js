//shorten the console.log()
const c = console.log.bind(document);

// check js set up is working
c("Hello, World!");

// The Game

//1. track the players score
let humanScore = 0;
let computerScore = 0;

//2. get the computer choice
function getComputerChoice() {
  // get a random number between 1 and 3
  let num = Math.floor(Math.random() * 3 + 1);

  // return a random computer choice based on random number
  return num === 1 ? "paper" : num === 2 ? "rock" : "scissors";
}

//3. get the human choice
function getHumanChoice() {
  return prompt("Enter rock, paper or scissors", "paper").toLowerCase();
}

//4. single round play
function playRound(humanChoice, computerChoice) {
  // When the human player wins
  if (
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    c(
      `You: ${humanChoice}\nComp: ${computerChoice}\nYou win! ${humanChoice} beats ${computerChoice}!`,
    );
    humanScore++;
  }
  // When the computer wins
  else if (
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    c(
      `You: ${humanChoice}\nComp: ${computerChoice}\nComp wins! ${computerChoice} beats ${humanChoice}!`,
    );
    computerScore++;
  }

  // all other cases: human === comp, draw
  else {
    c(`You: ${humanChoice}\nComp: ${computerChoice}\nDraw!`);
  }
}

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

  if (computerScore > humanScore) {
    winner = "Computer wins the game!";
  } else if (computerScore < humanScore) {
    winner = "You win the game!";
  } else {
    winner = "It is a Draw!";
  }

  c(
    `Human score: ${humanScore}  ||  Computer score: ${computerScore}\n${winner}`,
  );
}

playGame();
