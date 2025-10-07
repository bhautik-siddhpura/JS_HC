let ranNum = parseInt(Math.random() * 100 + 1)

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')

const p = document.createElement('p')

let prevGuess = [];
let numGuess = 1
let playGame = true;

if(playGame){
  submit.addEventListener('click' , function (e) {
    e.preventDefault()
    const guess = parseInt(userInput.value)
    console.log(guess)
    validateGuess(guess)
  });

}

function validateGuess(guess){
  if(isNaN(guess)){
    alert("please enter valid number")
  }
  else if(guess < 1){
    alert("enter number above 1")
  }
  else if(guess > 100){
    alert("enter number less than 100")
  }
  else{
    prevGuess.push(guess);
    if(guess === 11){
      displayGuess(guess);
      displayMessage(`Game Over , Currect Random Numer Is : ${ranNum}`);
      endGame();
    }
    else{
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess){
  if(guess === ranNum){
    displayMessage(`Your Choose Right Number , Game Over`)
    endGame();
  }
  else if(guess < ranNum){
    displayMessage(`Number Which You Choose Is Too Low`)
  }
  else if(guess > ranNum){
    displayMessage(`Number Which You Choose Is Too High`)
  }
}

function displayGuess(guess){
  userInput.value = '';
  // for print next ele require to make epmty 
  guessSlot.innerHTML += `${guess},  `;
  // how many guess are there right now happen
  numGuess++;
  // inc. 1 to 10
  remaining.innerHTML = `${11 - numGuess}  `;
  // remaining are there 
}

function displayMessage(message){
  lowOrHi.innerHTML = `<h2>${message}</h2>`
}

function endGame(){
  userInput.value = '';
  userInput.setAttribute('disabled' , '');
  // (key , value) now user not able to put any value
  p.classList.add('button');
  p.innerHTML = `<h2 id= "newGame" >Start New Game</h2>`
  // this writen in button
  startOver.appendChild(p);
  // help to show in page
  playGame = false;
  newGame();
}

function newGame(){
  const theNewGame = document.querySelector('#newGame')
  theNewGame.addEventListener('click' , function(e) {
    ranNum = parseInt(Math.random() * 100 + 1)
    prevGuess = [];
    numGuess = 1;
    guessSlot.innerHTML = '';
    remaining.innerHTML = `${11 - numGuess}`
    userInput.removeAttribute('disabled')
    startOver.removeChild(p)

    playGame = true

  });
}