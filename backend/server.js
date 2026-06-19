import { createServer } from "node:http"
import express from "express"
import { Server } from "socket.io"
import cors from "cors"

const app = express()
const server = createServer(app)
const room = 'group'

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        credentials: true,
    },
});

io.on('connection', (socket) => {
    socket.on('joinRoom', async (userName) => { await socket.join(room) })

    socket.on('sendMessage', (msg) => {
        socket.to(room).emit("sendMessage", msg)
    })

    socket.on("typing", (userName) => {
        socket.to(room).emit('typing', userName)
    })

    socket.on("stopTyping", (userName) => {
        socket.to(room).emit('stopTyping', userName)
    })
})

app.get('/', (req, res) => {
    res.end('<h1>Hello  </h1>');
})

server.listen(3000, () => {
    console.log('Server started at 3000 port')
})