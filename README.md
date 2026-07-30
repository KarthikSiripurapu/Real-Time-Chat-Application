# Real-Time Chat Application

A real-time one-to-one chat application built using the MERN Stack and Socket.IO. Users can register, log in securely, view online users, and exchange messages instantly with chat history stored in MongoDB.

## 🚀 Features

- User Registration and Login
- JWT Authentication
- One-to-One Real-Time Chat
- Online/Offline User Status
- Message History
- Last Message Preview
- User Search
- Responsive User Interface

## 🛠️ Tech Stack

### Frontend
- React.js
- CSS
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- bcrypt.js

### Database
- MongoDB
- Mongoose

## 📂 Project Structure

```
Real-Time-Chat-Application/
│── client/
│── server/
│── README.md
```

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/KarthikSiripurapu/Real-Time-Chat-Application.git
```

### Navigate to the project

```bash
cd Real-Time-Chat-Application
```

### Install dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd ../client
npm install
```

### Create a `.env` file inside the `server` folder

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start the backend

```bash
cd server
npm start
```

### Start the frontend

```bash
cd client
npm run dev
```

The application will run at:

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5000
```

## 📸 Features

- Secure User Authentication
- Real-Time Messaging
- Online User Status
- Chat History
- User Search
- Last Message Preview

## 🔮 Future Improvements

- Group Chat
- File Sharing
- Emoji Support
- Read Receipts
- Typing Indicator
- User Profile Pictures
- Push Notifications

## 👨‍💻 Author

**Karthik Siripurapu**

GitHub: https://github.com/KarthikSiripurapu
