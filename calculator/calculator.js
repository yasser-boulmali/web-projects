let resultHTML='';
let previousHTML='';
let operatorHTML='';
let justCalculated=false;
let lastOperand='';
let error=false;
document.querySelectorAll('.number-button, .zero-button').forEach((button)=>{
  button.addEventListener('click',()=>{
    if (justCalculated) {
      resultHTML = '';
      justCalculated = false;
    };
    if(button.innerText!=='.'){
      resultHTML+=button.innerText;
    }
    else{
      if(resultHTML.includes('.')===false){
        resultHTML+=button.innerText;
      }
    }
    document.querySelector('.result-container').innerText=resultHTML;
  });
});
document.querySelectorAll('.operation-button').forEach((button)=>{
  button.addEventListener('click',()=>{
    if(previousHTML==='' ){
      previousHTML=document.querySelector('.result-container').innerText;
    }
    else{
      if(!justCalculated){
        let num1=Number(previousHTML);
        let num2=Number(resultHTML);  
        let result;
        switch(operatorHTML){
          case '+':
            result = num1 + num2;
          break;
          case '-':
            result = num1 - num2;
          break;
          case '*':
            result = num1 * num2;
          break;
          case '/':
            if(num2===0){
              error=true;
            }else{
              result = num1 / num2;
            }
          break;

        }
        if(error){
          resultHTML='error';
          alert("can't devide by 0")
          error=false
        }
        else{
          previousHTML=String(result);
        }
      }
  }
  resultHTML='';
  operatorHTML=button.innerText;
  document.querySelector('.result-container').innerText=operatorHTML;
})});
document.querySelector('.percent-button').addEventListener('click',()=>{
  let result=Number(resultHTML);
  result=result/100;
  resultHTML=String(result);
  document.querySelector('.result-container').innerText=resultHTML;
})
document.querySelector('.equal-button').addEventListener('click',()=>{
  let num1,num2;
  if(justCalculated){
    num1=Number(resultHTML)
    num2=Number(lastOperand)
  }else{
    num1=Number(previousHTML);
    num2=Number(resultHTML);
  }
  let result;
  switch(operatorHTML){
    case '+':
      result = num1 + num2;
    break;
    case '-':
      result = num1 - num2;
    break;
    case '*':
      result = num1 * num2;
    break;
    case '/':
      if(num2===0){
        error=true;
      }else{
        result = num1 / num2;
      }
    break;
  };
  if(!justCalculated){
    lastOperand=resultHTML;
  }
  if(error){
    resultHTML='error';
    alert("can't devide by 0")
    error=false
  }
  else{
    resultHTML=String(result);
    previousHTML=String(result);
  }
  document.querySelector('.result-container').innerText=resultHTML;
  justCalculated=true;
})
document.querySelector('.ac-button').addEventListener('click',()=>{
  previousHTML='';
  resultHTML='';
  operatorHTML='';
  lastOperand='';
  justCalculated=false;
  alert('the calculator reset');
  document.querySelector('.result-container').innerText=0;
})
document.querySelector('.delete-button').addEventListener('click',()=>{
  resultHTML=resultHTML.slice(0,-1);
  if(resultHTML!=0){
    document.querySelector('.result-container').innerText=resultHTML;
  }
  else{
    document.querySelector('.result-container').innerText='0';
  }
})