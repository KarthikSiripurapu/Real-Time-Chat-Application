# QuickChat 💬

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
QuickChat/
│── client/
│── server/
│── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/QuickChat.git
```

### 2. Navigate to the project

```bash
cd QuickChat
```

### 3. Install dependencies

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

### 4. Create a `.env` file inside the `server` folder

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the backend

```bash
cd server
npm start
```

### 6. Start the frontend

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

## 📸 Features Preview

- Secure User Authentication
- Real-Time Messaging
- Online User Status
- Chat History
- User Search
- Last Message Preview

## 📖 Future Improvements

- Group Chat
- File Sharing
- Emoji Support
- Read Receipts
- Typing Indicator
- User Profile Pictures
- Message Notifications

## 👨‍💻 Author

**Karthik Siripurapu**

GitHub: https://github.com/KarthikSiripurapu

---

⭐ If you found this project useful, consider giving it a star.
