const ranNum = parseInt(Math.random() * 100 + 1);
console.log(ranNum);

const subG = document.querySelector('#subt');
const Guesses = document.querySelector('.guesses');
const prevGue = [];
const Remaing = document.querySelector('.lastResult');
const display = document.querySelector('.lowOrHi');

let gameOver = false; // always use this ;

function l(guessF){
   display.textContent = `${guessF} is low`
   prevGue.push(guessF);
   Guesses.textContent = prevGue.join(", ");
   
};

function h(guessF){
  display.textContent = `${guessF} is high`;
  prevGue.push(guessF);
  Guesses.textContent = prevGue.join(", ");
   
}
function R(guessF){
  display.textContent = ` YEAHH YOU'VE GOT IT THE NUM IS ${guessF}`;
  gameOver = true;
}

subG.addEventListener('click' , function(event){
  // we will eval the guesses ;
  event.preventDefault();
  if(gameOver) return;
  const guessF = parseInt(document.querySelector('#guessField').value);
  
  
  if(guessF === ranNum){
    const corr = R(guessF);
  }
  if(guessF < ranNum){
    const low = l(guessF);
    rem();
  }
  if(guessF > ranNum){
    const high =  h(guessF);
    rem(); 
    
  }
  document.querySelector('#guessField').value = "";
 
})

let remain = 10;
function rem(){
  remain --;
  Remaing.textContent = `${remain}`
  if(remain === 0) return gameend();
  
  
}

function gameend(){
  gameOver = true;
  display.textContent = `you have ran out of attempt start new game  the value  was ${ranNum}`;
  // newGame();

}
// function newGame(){
//   gameOver  = false;
//   prevGue.length = 0;
//   Remaing.textContent = 10;


// }
