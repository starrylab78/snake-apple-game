const board = document.querySelector('.board');
const startButton=document.querySelector('.btn-start');
const restartButton=document.querySelector('.btn-restart');
const modal=document.querySelector('.modal');
const gameOverModal=document.querySelector('.game-over');
const startGameModal=document.querySelector('.start-game');

const highScoreElement=document.querySelector('#high-score');
const scoreElement=document.querySelector('#score');
const timeElement=document.querySelector('#time');

let highScore= JSON.parse(localStorage.getItem('highScore')) || 0;
let score= 0;
let time=`00:00`;

highScoreElement.innerText = highScore;

const blockHeight = 30;
const blockWidth = 30;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId=null;
let timerIntervalId=null;

function food(){
    let food={  
    x:Math.floor(Math.random()*rows),
    y:Math.floor(Math.random()*cols)
}
}


const blocks = [];
let snake = [{
    x: 1, y: 3
}
// {
//     x: 1, y: 4
// },
// {
//     x: 1, y: 5
// }\
]

let direction="right" ;

function board(){
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}
}

function movement(){
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }else if(direction==='right'){
         head = { x: snake[0].x, y: snake[0].y + 1 }
    }else if(direction==='down'){
         head = { x: snake[0].x+1, y: snake[0].y }
    }
    else if(direction==='up'){
         head = { x: snake[0].x-1, y: snake[0].y }
    }

}

function gameOver(){
     clearInterval(intervalId);
        clearInterval(timerIntervalId)
        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex"
}

function render() {
     let head = null;

     blocks[`${food.x}-${food.y}`].classList.add('food');
     
    
    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols){
       
        return;
    }


    for(let segment of snake){
    if(head.x === segment.x && head.y === segment.y){
        clearInterval(intervalId);
        clearInterval(timerIntervalId);
        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex";
        return;
    }
}
      //food consume logic
    if(head.x===food.x && head.y===food.y){
         blocks[`${food.x}-${food.y}`].classList.remove("food");
           food={
    x:Math.floor(Math.random()*rows),
    y:Math.floor(Math.random()*cols)
}
 blocks[`${food.x}-${food.y}`].classList.add("food");
 snake.unshift(head);

  score+=10;
  scoreElement.innerText=score;

  if(score>highScore){
    highScore=score;
    localStorage.setItem('highScore',JSON.stringify(highScore));
  }


 } 

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
}

 
startButton.addEventListener('click',()=>{
     modal.style.display="none";
intervalId=setInterval(() => { render( )}, 300)
timerIntervalId=setInterval(()=>{
    let [min,sec]=time.split(":").map(Number)
    if(sec===59){
        min+=1;
        sec=0;
    }else{
        sec+=1;
    }
    time = `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    timeElement.innerText=time;
},1000)
})


restartButton.addEventListener('click',restartGame);

function restartGame(){
    clearInterval(timerIntervalId);
  time=`00:00`
timerIntervalId=setInterval(()=>{
    let [min,sec]=time.split(":").map(Number)

    if(sec===59){
        min+=1;
        sec=0;
    }else{
        sec+=1;
    }

    time = `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    timeElement.innerText=time;

},1000);
     score = 0;
    timeElement.innerText=time;
      scoreElement.innerText = score;
      timeElement.innerText=time;
      highScoreElement.innerText = highScore;
    clearInterval(intervalId);
        for(let key in blocks){
            blocks[key].classList.remove('fill','food')
        }
    
  modal.style.display="none";
  snake=[{x:1,y:3}];
  food={  
    x:Math.floor(Math.random()*rows),
    y:Math.floor(Math.random()*cols)
}
direction="right";
intervalId=setInterval(() => { render( )}, 300)

}



addEventListener("keydown", (event)=>{
   if(event.key==="ArrowUp"){
    direction='up';
   }else if(event.key==="ArrowDown"){
    direction="down";
   }else if(event.key==="ArrowLeft"){
    direction="left";
   }else if(event.key==="ArrowRight"){
    direction="right";
   }
});