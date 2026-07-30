import { useEffect, useState, useRef } from "react";
import axios from "axios";
import socket from "../services/socket";

import "./ChatWindow.css";

function ChatWindow({ selectedUser }) {

    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    const messagesEndRef = useRef(null);

    const currentUser = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        if (!selectedUser) return;

        const fetchMessages = async () => {

            try {

                const res = await axios.get(
                    `http://localhost:5000/api/messages?sender=${currentUser._id}&receiver=${selectedUser._id}`
                );

                setMessages(res.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchMessages();

    }, [selectedUser]);

    useEffect(() => {

        socket.on("receiveMessage", (message) => {

            setMessages((prev) => [...prev, message]);

        });

        return () => {

            socket.off("receiveMessage");

        };

    }, []);

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages]);

    const sendMessage = async () => {

        if (!text.trim()) return;

        try {

            const res = await axios.post(
                "https://real-time-chat-application-kxaf.onrender.com/api/messages",
                {
                    sender: currentUser._id,
                    receiver: selectedUser._id,
                    message: text,
                }
            );

            socket.emit("sendMessage", res.data.data);

            setMessages((prev) => [...prev, res.data.data]);

            setText("");

        } catch (error) {

            console.log(error);

        }

    };

    const formatTime = (date) => {

        return new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

    };

    return (

        <div className="chat-window">

            {

                selectedUser ? (

                    <>

                        <div className="chat-header">

                            {selectedUser.name}

                        </div>

                        <div className="messages">

                            {

                                messages.map((msg) => {

                                    const isOwn =
                                        msg.sender?.toString() === currentUser._id.toString() ||
                                        msg.sender?._id?.toString() === currentUser._id.toString();

                                    return (

                                        <div
                                            key={msg._id}
                                            className={isOwn ? "message own" : "message other"}
                                        >

                                            <p>

                                                {msg.message}

                                            </p>

                                            <small>

                                                {formatTime(msg.createdAt)}

                                            </small>

                                        </div>

                                    );

                                })

                            }

                            <div ref={messagesEndRef}></div>

                        </div>

                        <div className="chat-input">

                            <input
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Type message..."
                            />

                            <button onClick={sendMessage}>

                                Send

                            </button>

                        </div>

                    </>

                ) : (

                    <h2>Select a user</h2>

                )

            }

        </div>

    );

}

export default ChatWindow;