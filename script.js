const board=document.querySelector('.board');
const blockHeight=30;
const blockWidth=30;

const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);

const blocks=[]; 
const snake=[{
    x:1, y:3
},
{ 
    x:1, y:4
},
{
    x:1, y:5
}]

// for(let i=0;i<rows*cols;i++){
//     const block=document.createElement('div');
//     block.classList.add('block');
//     board.appendChild(block);
// }

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        const block=document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`]=block;
    }
}

function render(){
    snake.forEach(segment=>{
        console.log(blocks[`${segment.x}-${segment.y}`]);
    })
}
