const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const {addMessage}=require('./controllers/messageControllers');
const { timeStamp } = require('console');


// dotenv in our server.js

dotenv.config();


const app = express();
const server=http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
});


const PORT =process.env.PORT|| 5000;


// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));



// routes in our server file 

app.use('/api/messages', require('./routes/messageRoutes'));    


// root route 
app.get('/', (req, res) => {
    res.send({
        message: 'Welcome to the Messaging API',
        version : '1.0.0',
        endpoints:{
            getMessages: 'GET /api/messages',
            createMessage: 'POST /api/messages',
            deleteMessage: 'DELETE /api/messages',
            testClient: 'GET /index.html'
        }

    });
})

//scoket connection in backend 
io.on('connection',(socket)=>{
    console.log('New client connected:',socket.id);
    // welcome message to the user when connected by the server
    socket.emit('message',{
       user:"system",
       text:"Welcome to the chat application!",
       timeStamp: new Date().toISOString() 
    })

    socket.broadcast.emit('message',{
        user:"system",
        text:"A new user has joined the chat.",
        timeStamp: new Date().toISOString() 
    })
    
    // disconnnect futionlaity by the server
    socket.on('disconnect',()=>{
        console.log('Client disconnected:',socket.id);
        io.emit('message',{
            user:"system",
            text:"A user has left the chat.",
            timeStamp: new Date().toISOString() 
         })
    });


    // typing indicator functionality
    socket.on('typing',(data)=>{
        socket.broadcast.emit('userTyping',data);
    })

    //send and receive message functionality
    socket.on('sendMessage',(data)=>{
        const newMessage=addMessage(data);

        io.emit('receiveMessage',newMessage);
    });
})


// errr handling 
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Server error",
        error: err.message
    });
});

app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).json({
        success:false,
        message:"server error",
        error:err.message
    });
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});