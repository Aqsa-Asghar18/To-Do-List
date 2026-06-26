const input=document.getElementById("taskInput");

const addBtn=document.getElementById("addTask");

const taskList=document.getElementById("taskList");

addBtn.addEventListener("click",addTask);

function addTask(){

const task=input.value.trim();

if(task===""){
alert("Enter a Task");
return;
}

const li=document.createElement("li");

const span=document.createElement("span");

span.innerText=task;

span.addEventListener("click",()=>{

span.classList.toggle("completed");

});

const deleteBtn=document.createElement("button");

deleteBtn.innerText="Delete";

deleteBtn.className="delete";

deleteBtn.addEventListener("click",()=>{

li.remove();

});

li.appendChild(span);

li.appendChild(deleteBtn);

taskList.appendChild(li);

input.value="";

}

/* Scope */

function taskScope(){

let totalTasks=document.querySelectorAll("li").length;

console.log(totalTasks);

}

taskScope();

/* Closure */

function taskCounter(){

let count=0;

return function(){

count++;

console.log("Tasks Added:",count);

}

}

const updateCounter=taskCounter();

addBtn.addEventListener("click",updateCounter);

/* Hoisting */

showMessage();

function showMessage(){

console.log("Hoisting Works");

}

/* Promise */

function saveTask(){

return new Promise((resolve)=>{

setTimeout(()=>{

resolve("Task Saved");

},1000);

});

}

saveTask().then(result=>console.log(result));