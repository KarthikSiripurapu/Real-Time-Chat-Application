import { useEffect, useState } from "react";
import socket from "../services/socket";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";

import "../css/Chat.css";

function Chat() {

    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            socket.emit("join", user._id);
        }

    }, []);

    console.log("Selected User:", selectedUser);

    return (

        <div className="chat-container">

            <Sidebar
                setSelectedUser={setSelectedUser}
            />

            <ChatWindow
                selectedUser={selectedUser}
            />

        </div>

    );

}

export default Chat;