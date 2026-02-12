// Guess Game in the browser
// The HTML is minimal; the game runs entirely from this JavaScript file.

let min = 1;
let max = 100;

let secretNumber = getRandomNumber(min, max);
let attempts = 0;

startGame();

function startGame() {
  alert("Welcome to the Guess Game. You must guess a number between 1 and 100.");
  ask();
}

function ask() {
  const input = prompt("Enter your guess (1 to 100):");

  // If the user cancels the prompt, stop the game
  if (input === null) {
    alert("Game ended.");
    return;
  }

  const guess = parseInt(input);

  // Validate input
  if (isNaN(guess)) {
    alert("Please enter a valid number.");
    ask();
    return;
  }

  if (guess < min || guess > max) {
    alert("The number must be between 1 and 100.");
    ask();
    return;
  }

  attempts++;

  const hint = getHint(guess, secretNumber);

  if (guess === secretNumber) {
    alert("Correct. You guessed the number in " + attempts + " attempts.");
    return;
  }

  alert(hint);
  ask();
}

function getHint(guess, secretNumber) {
  const difference = Math.abs(guess - secretNumber);

  if (difference <= 5) return "Very hot";
  if (difference <= 15) return "Hot";
  if (difference <= 30) return "Warm";
  return "Cold";
}

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}