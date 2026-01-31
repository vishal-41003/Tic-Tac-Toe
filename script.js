const cells= document.querySelectorAll('.cell');
const StatusText= document.getElementById('status');
let currentPlayer="X";
let gameActive=true;

    const winningCombination=[[0,1,2],[3,4,5],[6,7,8],
                             [0,3,6],[1,4,7],[2,5,8],
                             [0,4,8],[2,4,6] 
                           ];

      cells.forEach((cell,index)=>{
        cell.addEventListener('click',()=>handelClick(cell,index));
      });

      function handelClick(cell,index){
        if(cell.textContent!==''|| !gameActive) return;

        cell.textContent=currentPlayer;

        if(CheckWinner()){
            StatusText.textContent=`Player ${currentPlayer} Wins.`;
            gameActive=false;
            return;
        }

        if(isDraw()){
            StatusText.textContent="It's A Draw";
            gameActive=false;
            return;
        }

        currentPlayer= currentPlayer== "X"?"O":"X";
        StatusText.textContent=`Player ${currentPlayer}'s Turn`;
      }

       function CheckWinner(){
        return winningCombination.some(combo =>{
            return combo.every(index => cells[index].textContent==currentPlayer);
        });
       }   
       
       function isDraw(){
        return[...cells].every(cell => cell.textContent !=='');
       }

       function resetGame(){
        cells.forEach(cell => cell.textContent='');
        currentPlayer="X";
        gameActive=true;
        StatusText.textContent="Player X's turn";
       }


