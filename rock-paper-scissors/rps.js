let score=JSON.parse(localStorage.getItem('score'))||{
          wins:0,
          ties:0,
          losses:0,
        }
      ;
      /*
      if(!score){
        score={
          wins:0,
          ties:0,
          losses:0,
        }
      }*/
      updatescore();
      function game(playermove){
        const computermove=pickcomputermove();
        let result='';
        if(playermove==='Paper'){
          if(computermove==='Rock'){
            result='win';

          }else if(computermove==='Paper'){
            result='tie';
          }else{
            result='lose';
          }
          
        }else if(playermove==='Rock'){
          if(computermove==='Rock'){
            result='tie';

          }else if(computermove==='Paper'){
            result='lose';
          }else{
            result='win';
          }
        }else{
          if(computermove==='Rock'){
            result='lose';

          }else if(computermove==='Paper'){
            result='win';
          }else{
            result='tie';
          }
        }
        if(result==='win'){
          score.wins+=1;
          document.querySelector('.js-result').innerHTML=`you ${result}`;
        }else if(result==='tie'){
          score.ties+=1;
          document.querySelector('.js-result').innerHTML=result;
        }else{
          score.losses+=1;
          document.querySelector('.js-result').innerHTML=`you ${result}`;
        }

        localStorage.setItem('score',JSON.stringify(score));

        updatescore();

        document.querySelector('.js-moves').innerHTML=`you <img class="move-icon" src="images-rps/${playermove}-emoji.png"> 
        <img class="move-icon" src="images-rps/${computermove}-emoji.png"> computer`;
      }
      function updatescore(){
        document.querySelector('.js-score').innerHTML= `wins:${score.wins} ties:${score.ties} losses:${score.losses}`;
      }
      function pickcomputermove(){
        let computermove='';
        const random=Math.random();
        if(random>=0 && random<1/3){
          computermove = 'Rock';
        }else if(random<2/3){
          computermove='Paper';
        }else{
          computermove='Scissors';

        }
        return computermove;
      }
      let autoplay=false;
      let intervalid;
      function Autoplay(){
        if(!autoplay){
          intervalid=setInterval(()=>{
            const playermove=pickcomputermove();
            game(playermove);
          },1000);
          autoplay=true;
          document.querySelector('.auto-play-button').innerHTML='Stop Play';
        }else{
          clearInterval(intervalid);
          autoplay=false;
          document.querySelector('.auto-play-button').innerHTML='Auto Play';
        }

      }