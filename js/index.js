function addHabit(){
    let input = document.getElementById("habitInput");
    let habitText = input.value;
    
    if(habitText === ""){
        alert("Please enter a habit");
        return;
    }

    let li = document.createElement("li");

    li.innerText = habitText;

    li.onclick = function(){
        li.style.textDecoration = "line-through";
    };

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function(){
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("habitList").appendChild(li);

    input.value = "";

}