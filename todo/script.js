let inputBox = document.getElementById("inp");
let addBtn = document.getElementById("btn");
let list = document.getElementById("list");

function addItem(){
    let inputValue = inputBox.value;

    let li = document.createElement("li");
    li.textContent = inputValue;
    li.classList.add("list-item");

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener("click", ()=>{
        let updated = prompt("Edit your task:", inputValue);
        if(updated !== null && updated.trim() !== ""){
            li.firstChild.textContent = updated.trim(); 
        }
    });

    let delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("del-btn");

    delBtn.addEventListener("click", ()=>{
        list.removeChild(li);
    });

    li.appendChild(editBtn);   
    li.appendChild(delBtn);    
    list.appendChild(li);
    inputBox.value = "";
}

addBtn.addEventListener("click", addItem);
