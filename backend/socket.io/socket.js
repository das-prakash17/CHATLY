import { Server } from "socket.io";

export let io;
export const usersocketMap={}
export const getreceiversocketid=(receiverId)=>{
    return usersocketMap[receiverId];
}
export function socketsetup(http){
    io = new Server(http, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    })

    io.on("connection", (socket) => {
        console.log("a user connected");
        const userId = socket.handshake.query.userId;
        usersocketMap[userId] = socket.id;
        io.emit("getonlineuser", Object.keys(usersocketMap));


        socket.on("disconnect", () => {
            console.log("user disconnected");
            delete usersocketMap[userId];
            io.emit("getonlineuser", Object.keys(usersocketMap));
        });
    });
}