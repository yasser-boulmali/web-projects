const todolist=[];
function rendertodolist(){
  let todolistHTML='';
  todolist.forEach(function(todo,index){
    const {name}=todo;
    const {duedate}=todo;
    const html=`
    <div>${name}</div>
    <div> ${duedate}</div>
    <button class="delete-todo" onclick="
    todolist.splice(${index},1);
    rendertodolist();
    ">Delete</button>`;
    todolistHTML+=html;
  });
  document.querySelector('.js-todo-list').innerHTML=todolistHTML;

}

function addTodo(){
  const inputelt=document.querySelector('.js-name-input');
  const name=inputelt.value;
  const duedate=document.querySelector('.js-duedate-input').value;

  todolist.push({
    name,
    duedate}
  );
  inputelt.value='';
  document.querySelector('.js-duedate-input').value='';
  rendertodolist();
}
