let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  let userGuess = Number(document.getElementById("number").value);
  let result = document.getElementById("result");

  if (userGuess === randomNumber) {
    result.textContent = "🎉 Correct! You guessed it!";
  } else if (userGuess > randomNumber) {
    result.textContent = "Too high!";
  } else {
    result.textContent = "Too low!";
  }
}