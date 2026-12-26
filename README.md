# 🚀 SplitHub 🚗🍔

**SplitHub** is a collaborative platform that helps students save money by coordinating group food orders and shared rides. It enables users travelling to the same destination or ordering from the same place to collaborate, split expenses transparently, and communicate in real time.

---

## 📌 Problem Statement

Students often place separate food orders or book individual rides to the same destination, resulting in higher costs and inefficient coordination.

SplitHub addresses this problem by enabling **group food orders and shared rides**, allowing users to create groups, collaborate on shared expenses, and split bills transparently.

---

## 🎯 Key Features

- 👥 **Group Management** – Create and manage groups of users.
- 🛒 **Shared Cart** – Collaboratively add items to a common cart.
- 💰 **Automatic Bill Splitting** – Divide expenses among group members.
- 💬 **Real-Time Group Chat** – Communicate instantly using Socket.IO.
- 📄 **Invoice Upload & Verification** – Upload invoices for expense verification.
- 🔐 **Secure Authentication** – JWT-based authentication.
- 🛡️ **Role-Based Access Control** – Separate permissions for admins and members.
- ✅ **Admin-Only Checkout** – Restrict the checkout process to authorized group admins.

---

## 🏗️ System Architecture

SplitHub follows a client-server architecture in which the React frontend communicates with the Express backend through REST APIs and Socket.IO.

MongoDB stores application data, JWT handles authentication, and Multer manages file uploads.

```mermaid
flowchart TD
    A["Users"] --> B["React Frontend"]
    B --> C["Axios / REST API"]
    B <-->|"Real-Time Communication"| D["Socket.IO Client"]

    C --> E["Node.js + Express Backend"]
    D <-->|"WebSocket Events"| E

    E --> F["JWT Authentication"]
    E --> G["Authorization / RBAC"]
    E --> H["Business Logic"]

    H --> I["MongoDB"]
    H --> J["Multer File Upload"]
    J --> K["Invoice Files"]

    I --> L["Groups, Members, Carts and Orders"]
```

### Architecture Components

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React | User interface and interactions |
| Styling | Tailwind CSS | Responsive UI styling |
| API Communication | Axios | HTTP requests |
| Backend | Node.js + Express | Server-side logic and APIs |
| Database | MongoDB + Mongoose | Persistent data storage |
| Authentication | JWT | Secure user authentication |
| Real-Time Communication | Socket.IO | Group chat and live updates |
| File Uploads | Multer | Invoice file handling |

---

## 🔐 Authentication & Authorization

SplitHub uses JSON Web Tokens (JWT) for stateless authentication.

Role-Based Access Control (RBAC) distinguishes between:

- **Admin:** Has administrative permissions, including access to the checkout flow.
- **Member:** Can participate in groups, shared carts, and group conversations.

### Authentication Workflow

```mermaid
flowchart TD
    A["User"] --> B["Register / Login"]
    B --> C["React Frontend"]
    C --> D["Express Authentication API"]

    D --> E{"Valid Credentials?"}

    E -->|No| F["Return Authentication Error"]
    E -->|Yes| G["Generate JWT"]

    G --> H["Send Token to Client"]
    H --> I["Access Protected Route"]

    I --> J["Verify JWT"]
    J --> K{"Token Valid?"}

    K -->|No| L["Reject Request"]
    K -->|Yes| M["Identify User and Role"]
    M --> N["Authorize Requested Action"]
```

### Role-Based Access Control

```mermaid
flowchart TD
    A["Authenticated User"] --> B["JWT Verification"]
    B --> C["Identify User Role"]

    C --> D{"Role?"}

    D -->|Admin| E["Admin Permissions"]
    D -->|Member| F["Member Permissions"]

    E --> G["Manage Group"]
    E --> H["Admin-Only Checkout"]
    E --> I["Group Participation"]

    F --> J["Join Group"]
    F --> K["Use Shared Cart"]
    F --> L["Group Chat"]

    H --> M["Checkout Allowed"]
```

---

## 👥 Group Management Workflow

Users can create or join groups to coordinate shared food orders or rides.

```mermaid
flowchart TD
    A["User Login"] --> B["Create or Join Group"]
    B --> C["Group Created / Joined"]
    C --> D["Manage Group Members"]
    D --> E["Group Collaboration"]
    E --> F["Shared Cart and Group Chat"]
```

---

## 🛒 Shared Cart & Bill Splitting

The shared cart allows group members to contribute items to a common order.

The bill-splitting functionality helps distribute the total expense among participants.

```mermaid
flowchart TD
    A["Group Members"] --> B["Open Shared Cart"]
    B --> C["Add Items"]
    C --> D["Update Shared Cart"]
    D --> E["Calculate Total Bill"]
    E --> F["Determine Member Contributions"]
    F --> G["Calculate Individual Shares"]
    G --> H["Display Split Amounts"]
```

**Example:**

If a group places an order worth ₹1,000 and four members share the expense equally:

\[
\text{Individual Share} = \frac{1000}{4} = ₹250
\]

---

## 💬 Real-Time Group Chat

Socket.IO enables real-time communication between members of a group.

```mermaid
flowchart TD
    A["Group Member"] --> B["Send Message"]
    B --> C["Socket.IO Client"]
    C --> D["Socket.IO Server"]
    D --> E["Identify Group"]
    E --> F["Broadcast Message"]
    F --> G["Other Group Members"]
    G --> H["Display Message in Chat"]
```

This allows members to coordinate orders, discuss expenses, and share updates without repeatedly refreshing the application.

---

## 📄 Invoice Upload & Verification

Multer handles invoice file uploads on the backend.

```mermaid
flowchart TD
    A["User Selects Invoice"] --> B["Frontend Upload Request"]
    B --> C["Express Backend"]
    C --> D["Multer Middleware"]
    D --> E{"File Accepted?"}

    E -->|No| F["Return Upload Error"]
    E -->|Yes| G["Process Uploaded File"]
    G --> H["Invoice Available for Verification"]
    H --> I["Verification Result"]
```

---

## ✅ Admin-Only Checkout Workflow

Checkout access is restricted to authorized group admins.

```mermaid
flowchart TD
    A["User Requests Checkout"] --> B["JWT Authentication"]
    B --> C{"Authenticated?"}

    C -->|No| D["Reject Request"]
    C -->|Yes| E["Check User Role"]

    E --> F{"Admin?"}

    F -->|No| G["Access Denied"]
    F -->|Yes| H["Allow Checkout"]
    H --> I["Process Order"]
```

---

## 🔄 Overall Application Workflow

```mermaid
flowchart TD
    A["User Registration / Login"] --> B["JWT Authentication"]
    B --> C["Create or Join Group"]

    C --> D["Group Collaboration"]

    D --> E["Shared Cart"]
    D --> F["Real-Time Group Chat"]

    E --> G["Add Items"]
    G --> H["Calculate Total Bill"]
    H --> I["Split Expenses"]

    I --> J["Invoice Upload"]
    J --> K["Invoice Verification"]

    K --> L["Admin Checkout Authorization"]
    L --> M{"Admin Authorized?"}

    M -->|No| N["Checkout Restricted"]
    M -->|Yes| O["Proceed with Checkout"]
```

---

## 🛠️ Tech Stack

### Frontend
- React
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- JSON Web Tokens (JWT)
- Socket.IO
- Multer

### Database
- MongoDB
- Mongoose

### Development Tools
- Git & GitHub
- Postman

---

## 🔒 Security Features

- JWT-based authentication.
- Protected routes for authenticated users.
- Role-Based Access Control (Admin vs Member).
- Admin-only checkout authorization.
- Backend-side authorization for restricted operations.
- Controlled file uploads using Multer.

---

## 🚀 Future Enhancements

- 💳 Integrated online payment gateway.
- 📍 Location-based group and ride matching.
- 🚗 Ride-sharing cost calculation.
- 📊 Detailed expense history and analytics.
- 🔔 Notifications for group activities and order updates.
- 🧾 Improved invoice verification and expense tracking.

---

## 🤝 Contributing

Contributions, suggestions, and feature improvements are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch to your fork.
5. Open a Pull Request.

---

## ⭐ Support

If you find SplitHub useful, consider giving the repository a ⭐ on GitHub!

**SplitHub — Collaborate, Share, and Save Together!** 🚀
