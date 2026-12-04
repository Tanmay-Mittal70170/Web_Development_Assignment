let form=document.getElementById("task_form")

let todos=[];

form.addEventListener("submit",function(event){

// first preventing the default behaviour of form it will not share the details to ServiceWorkerRegistration.
    event.preventDefault()
    let todo={
        id:Date.now(),
        task: form.task.value,
        priority:form.priority.value
    }
    todos.push(todo)

    showAllTodos(todos)

})

let todosContainer= document.getElementById("all-todos")


function showAllTodos(todos){

    for (var index in todos){
        let row=document.createElement("tr")
        
        let todoId=document.createElement("tr")
        todoId.innerText=todos[index]

        let todoTitle=document.createElement("tr")
        todoTitle.innerText= todos[index].task

        let todoPriority=document.createElement("tr")
        todoPriority.innerText=todos[index].priority

        let todoActions=document.createElement("td")
        
        let Editbtn=document.createElement("button")
        Editbtn.innerText="edit"

        let Deletebtn=document.createElement("button")
        Deletebtn.innerText="Delete"

        row.append(todoId,todoTitle,todoPriority,todoActions)
        todosContainer.append(row)
        todoActions.append(Editbtn,Deletebtn)

    }

    
    
}