//shorten the console.log()
const c = console.log.bind(document);

// check js set up is working
c("Hello, World!");

// The Game
// Get the buttons
const buttons = document.querySelectorAll(".selections button");

const selectionsDispaly = document.querySelector(".selections-display");
const scoresDispaly = document.querySelector(".scores-display");
const winnerDisply = document.querySelector(".winner");

const restart = document.querySelector(".restart");

//1. track the players score
let humanScore = 0;
let computerScore = 0;

buttons.forEach((button) =>
  button.addEventListener("click", (e) => {
    let humanChoice = e.target.textContent.toLowerCase();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);

    selectionsDispaly.textContent = "";
    selectionsDispaly.textContent = `You: ${humanChoice} || Comp: ${computerChoice}`;

    scoresDispaly.textContent = "";
    scoresDispaly.textContent = `Your score: ${humanScore} || Comp score: ${computerScore}`;

    if (humanScore === 5) {
      winnerDisply.textContent = "You win the game!";
      buttons.forEach((button) => (button.disabled = true));
      restart.style.display = "inline-block";
    }

    if (computerScore === 5) {
      winnerDisply.textContent = "Comp wins the game!";
      buttons.forEach((button) => (button.disabled = true));
      restart.style.display = "inline-block";
    }
  }),
);

restart.addEventListener("click", () => window.location.reload());

//2. get the computer choice

function getComputerChoice() {
  // get a random number between 1 and 3
  let num = Math.floor(Math.random() * 3 + 1);

  // return a random computer choice based on random number
  return num === 1 ? "paper" : num === 2 ? "rock" : "scissors";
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
      `You: ${humanChoice}\nComp: ${computerChoice}\nYou win round! ${humanChoice} beats ${computerChoice}!`,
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
      `You: ${humanChoice}\nComp: ${computerChoice}\nComp wins round! ${computerChoice} beats ${humanChoice}!`,
    );
    computerScore++;
  }

  // all other cases: human === comp, draw
  else {
    c(`You: ${humanChoice}\nComp: ${computerChoice}\nDraw!`);
  }
}
