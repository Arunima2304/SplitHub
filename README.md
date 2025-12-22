# SplitHub 🚗🍔

SplitHub is a MERN stack web application built to simplify shared rides and group food ordering for students and small groups.
It enables users to collaborate in real time, split bills automatically, and manage groups securely.

🌟 Overview

Share rides and reduce travel costs

Place group food orders without confusion

Automatic bill splitting

Real-time updates for all group members

Secure authentication using JWT

🧱 High-Level Architecture
1️⃣ Frontend

Technology: React.js, Tailwind CSS

Responsibilities:

User login and signup

Creating or joining groups

Viewing orders and bill splits

Displaying real-time updates

Communication:

Uses Axios to interact with backend APIs

Sends JWT token with protected requests

2️⃣ Backend

Technology: Node.js, Express.js

Responsibilities:

User authentication and authorization

Business logic for group creation and bill splitting

API handling for frontend requests

Security:

JWT-based authentication

Middleware-protected private routes

3️⃣ Database Layer

MongoDB (Primary):

User details

Group information

Orders and transactions

MySQL (Optional / Scalable Design):

Structured financial or payment-related data

Demonstrates hybrid database architecture

4️⃣ JWT Authentication Flow 🔐

User logs in

Backend verifies credentials

JWT token is generated

Token is sent to frontend

Frontend stores token

Token is sent with every request

Backend validates token before granting access

5️⃣ Real-Time Communication (Socket.IO ⚡)

Why Socket.IO?

Enables instant updates without refreshing the page

Used for:

Notifying users when a member joins a group

Real-time order status updates

Syncing bill changes across group members

🚀 Tech Stack
Frontend

React.js ⚛️

Tailwind CSS 🎨

React Router DOM 🧭

Backend

Node.js 🟢

Express.js 🚂

Database

MongoDB 🍃 (Mongoose)

MySQL (optional)

Authentication & Security

JWT 🔑

bcrypt 🔒

Tools & Utilities

Axios 🌐

dotenv 🌱

Nodemon 🔄

CORS 🌏

Socket.IO ⚡

✨ Features
🛣️ Shared Rides

Create or join ride groups

Share routes with other students

Split travel costs fairly

🍔 Group Food Orders

Create group orders

Automatic bill splitting

Track order status in real time

🔒 Secure Authentication

User registration and login

JWT-based session management

Encrypted passwords using bcrypt

🛠️ Getting Started
Prerequisites

Node.js

MongoDB

Git
