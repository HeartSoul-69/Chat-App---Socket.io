const socket = io('http://localhost:6900');

const form              = document.getElementById("sendContainer");
const messageInput      = document.querySelector(".msgInp");
const messageContainer  = document.querySelector(".Container") 

const append = (message, position) => {
    const messageElement = document.createElement("div");     //creates a div
    messageElement.innerText = message;                       //tells what value inside the div
    messageElement.classList.add("Message");                  //embed the css class to be used on div
    messageElement.classList.add(position);
    messageContainer.append(messageElement);                  //.append => puts the bubble inside chat window 
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = messageInput.value;
    append(`You : ${message}` , "right");
    socket.emit("send" , message);
    messageInput.value="";
})


const userName = prompt("Enter your name to join the conversation...");
socket.emit('New-user-joined', userName);

socket.on('new-user', name => {
    append(`${name} Joined the Chat`, 'right');
})

socket.on("recieve", data => {
    append(`${data.message} : ${data.name}` , "left");
} )