const users = {};

const socketHandler = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.on("join", (userId) => {

            users[userId] = socket.id;

            io.emit("onlineUsers", Object.keys(users));

        });

        socket.on("sendMessage", (data) => {

            const receiverSocket = users[data.receiver];

            if (receiverSocket) {

                io.to(receiverSocket).emit("receiveMessage", data);

            }

        });

        socket.on("disconnect", () => {

            for (const id in users) {

                if (users[id] === socket.id) {

                    delete users[id];

                }

            }

            io.emit("onlineUsers", Object.keys(users));

        });

    });

};

export default socketHandler;