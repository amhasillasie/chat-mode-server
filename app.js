


import { Server } from "socket.io"

import express from "express"
   
const app = express();

const PORT = process.env.port || 3001;

const httpServer = app.listen(PORT, () => {
    console.log(`server is now listening to ${PORT}`)
});

                         

const io = new Server(httpServer,{
    cors:{   
        origin:"*"
    }
})


                                                         


io.on("connection", (socket) => {
  
 console.log(`User ${socket.id} is connected`) 
   
 //handling a user joining room
 socket.on("user_join_room", (data) => {
    const { username, roomId } = data || {};

    socket.join(roomId);
    socket.to(roomId).emit("usre_join_room",`${username} has joined the chat`);
    console.log(`${username} has joined room ${roomId}`)
 } )            

// broadcast     
socket.on("send_message",({username,roomId,text}) => {
    socket.to(roomId).emit("message", {username,roomId,text });
})   


// leaving   
     
 socket.on("user_left_room", ({username, roomId}) => {
    socket.to(roomId).emit("message", {username,text:`${username} has left the chat `,type: "notif"} )
  }) 
  socket.on("user_typing",({ username,roomId }) => {
    socket.to(roomId).emit("user_typing",username);
  })                                           
})  