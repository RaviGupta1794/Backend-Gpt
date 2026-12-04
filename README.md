# MyOwnGPT – Backend

This repository contains the backend REST API for **MyOwnGPT**, an AI-powered chat application. It handles user authentication, chat management, database operations, and communication with the Groq AI API.

## 🚀 Project Overview

The backend is built using Node.js and Express.js. It provides REST APIs to connect the React frontend with MongoDB Atlas and the Groq AI service.

## ✨ Features

- **User Authentication:** User registration and login using JWT authentication.
- **Protected APIs:** Authentication middleware to protect user-specific routes.
- **AI Integration:** Generates AI responses using the Groq API.
- **Chat Management:** Create and manage chat conversations.
- **Chat History:** Store and retrieve conversations from MongoDB Atlas.
- **User-Specific Data:** Associate conversations with authenticated users.
- **REST API:** Handles communication between the frontend and backend.

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- JavaScript

### Database & Authentication
- MongoDB Atlas
- JWT (JSON Web Token)

### AI Integration
- Groq API

### Deployment & DevOps
- AWS EC2 (Ubuntu)
- PM2
- GitHub Actions

## 🔄 Application Architecture

1. The React frontend sends HTTP requests to the backend.
2. Express.js handles API requests and routes.
3. JWT middleware verifies authenticated requests.
4. MongoDB Atlas stores user information and chat conversations.
5. The Groq API generates AI responses.
6. The backend sends the response back to the frontend.

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/RaviGupta1794/Backend-Gpt.git
```

### 2. Navigate to the project directory

```bash
cd Backend-Gpt
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add the environment variables expected by the application:

```env
PORT=8080
MONGO_URL=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_jwt_secret
```

Replace the example values with your actual credentials. Never upload your `.env` file or expose API keys on GitHub.

### 5. Start the backend server

```bash
npm start
```

The backend server will run on the configured port.

## ☁️ Deployment

The backend is deployed on **AWS EC2 running Ubuntu**.

- **AWS EC2:** Hosts the backend application.
- **PM2:** Keeps the Node.js backend process running.
- **GitHub Actions:** Automates backend deployment when changes are pushed to the main branch.
- **Environment Variables:** Sensitive configuration values are managed through GitHub Secrets and the server environment.

## 🔗 Related Links

**Frontend Repository:**  
https://github.com/RaviGupta1794/Frontend-gpt

**Backend Repository:**  
https://github.com/RaviGupta1794/Backend-Gpt

**Live Application:**  
http://ec2-16-179-56-35.ap-southeast-2.compute.amazonaws.com

## 👨‍💻 Author

**Ravi Gupta**

GitHub: https://github.com/RaviGupta1794

---

⭐ If you find this project interesting, feel free to explore the repository!
