const User = require("../models/User");

async function handleConnection(socket) {
    console.log("User connected:", socket.id);
    const user_id = socket.handshake.query["user_id"];

    if (user_id) {
        await User.findByIdAndUpdate(user_id, { socket_id: socket.id, status: "Online" });
    }
}

async function handleDisconnect(socket, data) {
    console.log("User disconnected:", socket.id);
    
    if (data?.user_id) {
        await User.findByIdAndUpdate(data.user_id, { status: "Offline" });
    }

    socket.disconnect(0);
}

module.exports = { handleConnection, handleDisconnect };
