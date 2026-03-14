const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const restartButton = document.querySelector('.btn-restart');
const modal = document.querySelector('.modal');
const gameOverModal = document.querySelector('.game-over');
const startGameModal = document.querySelector('.start-game');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

let highScore = JSON.parse(localStorage.getItem('highScore')) || 0;
let score = 0;
let time = "00:00";

highScoreElement.innerText = highScore;

const blockHeight = 30;
const blockWidth = 30;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;
let gameSpeed = 300;

const blocks = [];

let snake = [{ x: 1, y: 3 }];

let direction = "right";

let food = generateFood();


// ---------- FOOD GENERATOR ----------

function generateFood(){

let newFood;

do{
    newFood = {
        x: Math.floor(Math.random()*rows),
        y: Math.floor(Math.random()*cols)
    };
} while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));

return newFood;

}


// ---------- CREATE BOARD ----------

function createBoard(){

for(let row=0; row<rows; row++){
for(let col=0; col<cols; col++){

const block = document.createElement('div');
block.classList.add('block');

board.appendChild(block);

blocks[`${row}-${col}`] = block;

}
}

}

createBoard();
blocks[`${snake[0].x}-${snake[0].y}`].classList.add("fill");


// ---------- SNAKE MOVEMENT ----------

function movement(){

if(direction === "left"){
return {x: snake[0].x , y: snake[0].y - 1};
}

if(direction === "right"){
return {x: snake[0].x , y: snake[0].y + 1};
}

if(direction === "up"){
return {x: snake[0].x - 1 , y: snake[0].y};
}

if(direction === "down"){
return {x: snake[0].x + 1 , y: snake[0].y};
}

}


// ---------- GAME OVER ----------

function gameOver(){

clearInterval(intervalId);
clearInterval(timerIntervalId);

modal.style.display="flex";
startGameModal.style.display="none";
gameOverModal.style.display="flex";

}


// ---------- TIMER ----------

function startTimer(){

timerIntervalId = setInterval(()=>{

let [min,sec] = time.split(":").map(Number);

if(sec===59){
min+=1;
sec=0;
}else{
sec+=1;
}

time = `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;

timeElement.innerText = time;

},1000)

}


// ---------- GAME LOOP ----------

function render(){

let head = movement();

blocks[`${food.x}-${food.y}`].classList.add('food');


// wall collision
if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
gameOver();
return;
}


// self collision
for(let segment of snake){
if(head.x === segment.x && head.y === segment.y){
gameOver();
return;
}
}


// remove snake from board
snake.forEach(segment=>{
blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
});


// add new head
snake.unshift(head);


// food logic
if(head.x === food.x && head.y === food.y){

blocks[`${food.x}-${food.y}`].classList.remove('food');

food = generateFood();
if(gameSpeed > 80){
    gameSpeed -= 10;
    clearInterval(intervalId);
    intervalId = setInterval(render, gameSpeed);
}

score += 10;
scoreElement.innerText = score;

if(score > highScore){
highScore = score;
localStorage.setItem('highScore', JSON.stringify(highScore));
}

}else{
snake.pop();
}


// draw snake
snake.forEach(segment=>{
blocks[`${segment.x}-${segment.y}`].classList.add('fill');
});

}


// ---------- START BUTTON ----------

startButton.addEventListener("click",()=>{

modal.style.display="none";

intervalId = setInterval(render,gameSpeed);

startTimer();

});


// ---------- RESTART ----------

restartButton.addEventListener("click",restartGame);

function restartGame(){

clearInterval(timerIntervalId);
clearInterval(intervalId);

time="00:00";
score=0;

scoreElement.innerText = score;
timeElement.innerText = time;
highScoreElement.innerText = highScore;

for(let key in blocks){
blocks[key].classList.remove('fill','food');
}

snake=[{x:1,y:3}];

food = generateFood();

direction="right";

modal.style.display="none";

intervalId = setInterval(render,300);

startTimer();

}


// ---------- CONTROLS ----------

addEventListener("keydown",(event)=>{

if(event.key==="ArrowUp" && direction!=="down"){
direction="up";
}
else if(event.key==="ArrowDown" && direction!=="up"){
direction="down";
}
else if(event.key==="ArrowLeft" && direction!=="right"){
direction="left";
}
else if(event.key==="ArrowRight" && direction!=="left"){
direction="right";
}

});