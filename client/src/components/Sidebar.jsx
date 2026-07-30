import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

import "./Sidebar.css";

function Sidebar({ setSelectedUser }) {

    const [users, setUsers] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [search, setSearch] = useState("");

    const currentUser = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        const fetchUsers = async () => {

            try {

                const res = await axios.get(
                    "https://real-time-chat-application-kxaf.onrender.com/api/users"
                );

                const filteredUsers = res.data.filter(
                    (user) => user._id !== currentUser._id
                );

                setUsers(filteredUsers);

            } catch (error) {

                console.log(error);

            }

        };

        fetchUsers();

    }, []);

    useEffect(() => {

        socket.on("onlineUsers", (users) => {

            setOnlineUsers(users);

        });

        return () => {

            socket.off("onlineUsers");

        };

    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="sidebar">

            <h2>Chats</h2>

            <input
                type="text"
                className="search-box"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {

                filteredUsers.length > 0 ? (

                    filteredUsers.map((user) => (

                        <div
                            key={user._id}
                            className="user"
                            onClick={() => setSelectedUser(user)}
                        >

                            <div className="user-info">

                                <div className="user-top">

                                    <span className="user-name">
                                        {user.name}
                                    </span>

                                    <span>

                                        {
                                            onlineUsers.includes(user._id)
                                                ? "🟢"
                                                : "⚪"
                                        }

                                    </span>

                                </div>

                                <div className="last-message">

                                    {user.lastMessage}

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <p className="no-users">
                        No users found
                    </p>

                )

            }

        </div>

    );

}

export default Sidebar;