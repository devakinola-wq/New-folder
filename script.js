var allTodo = []
function addTodo(){
    if(!inPut.value){
        showAlert(' please enter your todo 😊😂','alert alert-danger mt-3 text-center w-50 m-auto')
        setTimeout(()=>{
            showAlert("","")
        },3000)
    } else{
        showAlert("Add successfully 👍👍✔✔",'alert alert-success mt-3 text-center w-50 m-auto')
        setTimeout(()=>{
            showAlert("","")
        },3000)
        localStorage.setItem("todo",inPut.value,5)
      allTodo.push(inPut.value)
     console.log(allTodo)
     disPlay()   
    }
    
}   
function disPlay(){
    disp.innerHTML = ""
      for (let index = 0; index < allTodo.length; index++) {
      disp.innerHTML += `
      <h3>${index+1}</h3>
      <h3> ${allTodo[index]}</h3>
      <button class="btn btn-danger my-2" onclick="deleteTodo(${index})">delete Todo</button>
      <button class="btn btn-warning my-2" onclick="editTodo(${index})">Edit Todo</button>
      `
      }
}
function deleteAlltodo(){
var userResponse =confirm("are your sure your want delete all")
if(userResponse == true){
allTodo.splice(0,allTodo.length)
disp.innerHTML= allTodo;
        showAlert("successfully 👍👍✔✔",'alert alert-success mt-3 text-center w-50 m-auto')
        setTimeout(()=>{
            showAlert("","")
        },4000)
}
} 
function deleteTodo(userindex){
    disp.innerHTML =""
allTodo.splice(userindex,1)
disPlay()
showAlert("Delete successfully 👍👍✔✔",'alert alert-success mt-3 text-center w-50 m-auto')
setTimeout(()=>{
      showAlert("","")
  },3000)
}
function editTodo(userindex){
    var user3 = prompt("what did you want to replace with it") 
    if(!user3){
        alert("you think say you dey wise")
    } else{
        allTodo.splice(userindex,1,user3)
        disPlay()
      showAlert("Edit successfully 👍👍✔✔",'alert alert-success mt-3 text-center w-50 m-auto')
      setTimeout(()=>{
            showAlert("","")
        },3000)
    }
}
function showAlert(msg,className){
    alertmsg.innerText =msg
    alertmsg.className =className
}