let score = JSON.parse(localStorage.getItem('score'))||{
        Wins:0,
        Lost:0,
        Tie:0
};

updateScore();

function moveRandom(){
  let randomNumber = Math.random();
  let move =' ';
  if(randomNumber >= 0 && randomNumber <= 1/3){
    move = 'Rock';
    }
    else if(randomNumber >1/3 && randomNumber <= 2/3){
    move = 'Paper';
    }
    else if(randomNumber >2/3 && randomNumber <=1){
    move = 'Scissor';
    }
    return move;
}

function playGame(playerMove){
  let computerMove = moveRandom();
  let result =' ';

  if(playerMove === 'Rock'){
        if(computerMove === 'Rock'){
          result = 'Tie';
        }else if(computerMove === 'Scissor'){
          result ='Winner';
        }else if(computerMove === 'Paper'){
          result = 'Lost';
        }
      }
      
      if(playerMove === 'Paper'){
        if(computerMove === 'Rock'){
          result = 'Winner';
        }else if(computerMove === 'Scissor'){
          result ='Lost';
        }else if(computerMove === 'Paper'){
          result = 'Tie';
        }
      }

      if(playerMove === 'Scissor'){
        if(computerMove === 'Rock'){
          result = 'Lost';
        }else if(computerMove === 'Scissor'){
          result ='Tie';
        }else if(computerMove === 'Paper'){
          result = 'Winner';
        }
      }
      
      if(result === 'Winner'){
        score.Wins +=1;
      }else if(result === 'Lost'){
        score.Lost +=1;
      }else if(result === 'Tie'){
        score.Tie +=1;
      }
// Save to local storage
     localStorage.setItem('score', JSON.stringify(score));
     
     updateScore();

     document.querySelector('.js-result').innerHTML = result;

    // document.querySelector('.js-move').innerHTML= `Your Move ${playerMove}, Computer Move ${computerMove}`;
    document.querySelector('.js-move').innerHTML=`
    You
    <img src="${playerMove.toLowerCase()}.png" class="move-icon-result">
    <img src="${computerMove.toLowerCase()}.png" class="move-icon-result">
    Computer
    `;
    }

    function updateScore(){
      document.querySelector('.js-score').innerHTML=`Wins: ${score.Wins}, Losses: ${score.Lost}, Ties: ${score.Tie}`;
    }
    
function resetScore(){
  score.Wins = 0;
  score.Lost = 0;
  score.Tie = 0;
  localStorage.removeItem('score');
  updateScore();
  document.querySelector('.js-result').innerHTML='';
  document.querySelector('.js-move').innerHTML='';
}
  