// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function(e){

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(name.length < 3){
alert("Name must be 3 letters");
e.preventDefault();
}

if(!email.match(emailPattern)){
alert("Invalid Email");
e.preventDefault();
}

});

// TODO LIST
function addTask(){

let input=document.getElementById("taskInput");
let task=input.value.trim();

if(task==="") return;

let li=document.createElement("li");
li.innerHTML=`${task} <span onclick="this.parentElement.remove()">❌</span>`;

document.getElementById("taskList").appendChild(li);

input.value="";
}