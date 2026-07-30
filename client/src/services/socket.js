import { io } from "socket.io-client";

const socket = io("https://real-time-chat-application-kxaf.onrender.com");

export default socket;