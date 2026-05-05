let todolist = [];




onloade()
function onloade(){
  let todolistItem = localStorage.getItem('todolist');
 todolist = todolistItem ? JSON.parse(todolistItem) :[];
  displayItems();
}
function addTodo(){
  let inputElement = document.querySelector('#todo-input');
   let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;

  if(todoItem === '' || todoDate === '') return;

  todolist.push({item: todoItem, date: todoDate,});
   localStorage.setItem('todolist',JSON.stringify(todolist));
   inputElement.value = '';
   dateElement.value = '';
   

displayItems()
}
 
function displayItems(){
  let containerElement = document.querySelector('.todo-container');
  let newHtml = '';

  for(let i = 0; i < todolist.length; i++){
    let item = todolist[i].item;
  let Date = todolist[i].date;
    newHtml += `
     
      <span id="item">${item}</span>
      <span>${Date}</span>
      <button class ="delete-todo" onclick="todolist.splice(${i},1); displayItems() ;clearTodoIndex()">Delete</button>
     
    `;
  }
  containerElement.innerHTML = newHtml;
};
function clearTodoIndex(index){
  todolist.splice(0,0);
  localStorage.setItem('todolist',JSON.stringify(todolist));

  displayItems();
}

function clearData(){
  localStorage.removeItem('todolist');
  todolist = [];
  alert("Data deleted");
  displayItems();
}
