// <!-- Our Node Server which will handle socket.io connections  -->

const io = require('socket.io')(6900, {           //Stores the server instance inside variable named io   
    cors: {                                       //require = imports socket.io library
        origin: "http://127.0.0.1:5500"           //Starts socket.io server on PORT : 6900
    }
});                
                                    

//io     => Used to represent the entire socket.io server and all connected clients
//socket =>  represents an individual client connection 

//io.on     => listens for event on the server level
//socket.on => listens for event for individual clients service

//io.broadcast.emit => all connected clients including the sender -> recieves  the msg
//socket.broadcast.emit => all connected clients except the sender -> recieves the msg
//socket.emit => Only Sender -> recieves msgs

const users = {};                               //Creates an empty object.

io.on("connection", socket => {                 //When "connection" is stated run the given socket function
    socket.on('New-user-joined', name=>{
        users[socket.id] = name;
        console.log(`Hellow Bhiddu ${name} `);
        socket.broadcast.emit('new-user',name);     
    })

    socket.on('send', message=> {
        socket.broadcast.emit('recieve', {message:message , name: users[socket.id]})
    })
})