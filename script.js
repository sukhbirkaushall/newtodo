let btn = document.getElementById("btn");
let input = document.getElementById("todos");
let added = document.getElementById("newTask");

function submitValue() {
  if (input.value.trim() == "") {
    alert("Enter the Number");
  } 
  
  else {
    let li = document.createElement("li");
    li.textContent = input.value;
    added.appendChild(li);

    let btn1 = document.createElement("button");
    btn1.textContent = "remove";
    added.appendChild(btn1);
    
    input.value = "";

    btn1.addEventListener("click", removeValue);
    function removeValue() {
      added.removeChild(li);
      added.removeChild(btn1);
    }
  }
}

btn.addEventListener("click", submitValue);
