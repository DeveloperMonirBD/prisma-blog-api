# 📝 Prisma Blog API

\<p align="center">   A Modern, Scalable & Type-Safe Blog Management REST API \</p>

\<p align="center">   Built with Node.js, Express.js, TypeScript, Prisma ORM & PostgreSQL \</p>

\<p align="center">   \<a href="[https://prisma-blog-api.vercel.app/](https://prisma-blog-api.vercel.app/)">     \<img src="[https://img.shields.io/badge/Live%20API-Visit%20Project-2563EB?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Live%20API-Visit%20Project-2563EB?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live API"/>   \</a>   \<a href="[https://github.com/DeveloperMonirBD/prisma-blog-api](https://github.com/DeveloperMonirBD/prisma-blog-api)">     \<img src="[https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub"/>   \</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square\&logo=nodedotjs\&logoColor=white)"/>   \<img src="[https://img.shields.io/badge/Express.js-5-000000?style=flat-square&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-5-000000?style=flat-square\&logo=express\&logoColor=white)"/>   \<img src="[https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square\&logo=typescript\&logoColor=white)"/>   \<img src="[https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square\&logo=prisma\&logoColor=white)"/>   \<img src="[https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square\&logo=postgresql\&logoColor=white)"/>   \<img src="[https://img.shields.io/badge/Better%20Auth-Authentication-000000?style=flat-square](https://img.shields.io/badge/Better%20Auth-Authentication-000000?style=flat-square)"/>   \<img src="[https://img.shields.io/badge/Zod-Validation-3E67B1?style=flat-square](https://img.shields.io/badge/Zod-Validation-3E67B1?style=flat-square)"/> \</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Deployment](#-live-deployment)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Postman API Testing](#-postman-api-testing)
- [Error Handling](#-error-handling)
- [Useful Commands](#-useful-commands)
- [Deployment](#-deployment)
- [Author](#-author)

---

## 🎯 Overview

**Prisma Blog API** is a modern backend application designed to power a feature-rich Blog Management Platform.

Built with **Node.js, Express.js, TypeScript, Prisma ORM 7, and PostgreSQL**, this API provides a structured and scalable foundation for managing users, blog posts, comments, and platform statistics.

The application follows a clean modular architecture with dedicated controllers, services, routes, and middleware to ensure maintainability and separation of concerns.

It also integrates **Better Auth** for authentication, **Zod** for request validation, and a centralized global error-handling system for consistent and reliable API responses.

### 🌐 Live Deployment

| Resource          | Link                                                                       |
| ----------------- | -------------------------------------------------------------------------- |
| Live API          | [https://prisma-blog-api.vercel.app/](https://prisma-blog-api.vercel.app/) |
| GitHub Repository | [Prisma Blog API](https://github.com/DeveloperMonirBD/prisma-blog-api)     |

---

## ✨ Key Features

### 🔐 Authentication & User Management

- Email and password-based authentication.
- User registration and login.
- Session management with Better Auth.
- Protected API endpoints.
- User profile management.
- Role-based access control.
- Email verification support.

### 📝 Blog Post Management

- Create, retrieve, update, and delete posts.
- Retrieve posts by individual authors.
- Featured post management.
- Post status management.
- Search posts using keywords.
- Filter posts by status, featured status, and tags.
- Dynamic pagination and sorting.

### 💬 Comment Management

- Add comments to blog posts.
- Reply to existing comments.
- Retrieve comments by post.
- Retrieve comments by author.
- Update and delete comments.
- Manage comment approval status.

### 👤 User Management

- Retrieve authenticated user profiles.
- Update personal profiles.
- Retrieve all users.
- Retrieve individual user details.
- Update and delete users.
- Check email availability.
- Search and filter users.
- Pagination and sorting support.

### 📊 Statistics & Analytics

- Overall platform statistics.
- Growth statistics.
- Top-performing content.
- Content performance insights.

### 🛡️ Validation & Error Handling

- Comprehensive request validation using Zod 4.
- Request body, params, and query validation.
- Centralized global error handler.
- Prisma-specific error handling.
- Custom application error class.
- Reusable asynchronous error wrapper.
- Consistent JSON error responses.

### 🐘 Database & ORM

- PostgreSQL relational database.
- Prisma ORM 7 integration.
- PostgreSQL driver adapter using `@prisma/adapter-pg`.
- Type-safe database queries.
- UUID-based primary keys.
- Relational data management.

---

## 🛠️ Technology Stack

| Technology             | Purpose                             |
| ---------------------- | ----------------------------------- |
| **Node.js**            | JavaScript Runtime                  |
| **Express.js 5**       | Backend Framework                   |
| **TypeScript 7**       | Static Type Checking                |
| **Prisma ORM 7**       | Database ORM & Query Management     |
| **PostgreSQL**         | Relational Database                 |
| **pg**                 | PostgreSQL Client                   |
| **@prisma/adapter-pg** | Prisma PostgreSQL Driver Adapter    |
| **Better Auth**        | Authentication & Session Management |
| **Zod 4**              | Schema Validation                   |
| **Nodemailer**         | Email Sending                       |
| **CORS**               | Cross-Origin Resource Sharing       |
| **dotenv**             | Environment Configuration           |
| **tsx**                | TypeScript Development Runtime      |

---

## 🏛️ Project Architecture

The project follows a clean and modular architecture with a clear separation of responsibilities.

### Request Lifecycle

```text
                  Client Request
                        |
                        v
                   Express App
                        |
                        v
                    API Routes
                        |
                        v
                   Middlewares
                        |
             +----------+----------+
             |                     |
             v                     v
       Authentication         Validation
             |                     |
             +----------+----------+
                        |
                        v
                    Controller
                        |
                        v
                      Service
                        |
                        v
                   Prisma Client
                        |
                        v
                 PostgreSQL Adapter
                        |
                        v
                   PostgreSQL
                        |
                        v
                  JSON Response
```

### Architecture Responsibilities

| Layer       | Responsibility                                |
| ----------- | --------------------------------------------- |
| Routes      | Define API endpoints                          |
| Middlewares | Authentication, authorization, and validation |
| Controllers | Handle HTTP requests and responses            |
| Services    | Manage application business logic             |
| Validation  | Validate incoming request data                |
| Prisma      | Type-safe database operations                 |
| Errors      | Centralized error management                  |
| Utils       | Reusable helper functions                     |
| Lib         | Shared integrations and configurations        |

---

## 📁 Project Structure

```bash
prisma-blog-api/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── app.ts
│   ├── server.ts
│   │
│   ├── errors/
│   │   └── AppError.ts
│   │
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── prisma.ts
│   │   └── email/
│   │       └── verification.ts
│   │
│   ├── middlewares/
│   │   ├── auth.ts
│   │   ├── globalErrorHandler.ts
│   │   └── validateRequest.ts
│   │
│   ├── modules/
│   │   ├── comment/
│   │   │   ├── comment.controller.ts
│   │   │   ├── comment.interface.ts
│   │   │   ├── comment.route.ts
│   │   │   ├── comment.service.ts
│   │   │   └── comment.validation.ts
│   │   │
│   │   ├── post/
│   │   │   ├── post.controller.ts
│   │   │   ├── post.interface.ts
│   │   │   ├── post.route.ts
│   │   │   ├── post.service.ts
│   │   │   └── post.validation.ts
│   │   │
│   │   ├── statistic/
│   │   │   ├── statistic.controller.ts
│   │   │   ├── statistic.route.ts
│   │   │   ├── statistic.service.ts
│   │   │   └── statistic.validation.ts
│   │   │
│   │   └── user/
│   │       ├── user.controller.ts
│   │       ├── user.interface.ts
│   │       ├── user.route.ts
│   │       ├── user.service.ts
│   │       └── user.validation.ts
│   │
│   ├── scripts/
│   │   └── seedAdmin.ts
│   │
│   ├── types/
│   │   ├── express.d.ts
│   │   └── pagination.ts
│   │
│   └── utils/
│       ├── catchAsync.ts
│       └── pagination.ts
│
├── postman/
│   └── Prisma-Blog-API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm**
- **PostgreSQL**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/DeveloperMonirBD/prisma-blog-api.git

cd prisma-blog-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

Configure your database and application environment:

```env
PORT=5000

NODE_ENV="development"

DATABASE_URL="postgresql://username:password@localhost:5432/prisma_blog_db?schema=public"
```

Add the authentication and email configuration required by your Better Auth and Nodemailer setup.

**Security Note:** Never commit your actual `.env` file or expose sensitive credentials in your repository.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

### 6. Start Development Server

```bash
npm run dev
```

The development server will start using `tsx` watch mode.

**Local API URL:**

```text
http://localhost:5000
```

### 7. Build the Project

```bash
npm run build
```

TypeScript files will be compiled according to your `tsconfig.json` configuration.

---

## ⚙️ Environment Variables

| Variable       | Description                  |
| -------------- | ---------------------------- |
| `PORT`         | Application server port      |
| `NODE_ENV`     | Application environment      |
| `DATABASE_URL` | PostgreSQL connection string |

Depending on your authentication and email implementation, additional configuration may be required for:

- Better Auth secret and base URL.
- Email verification credentials.
- SMTP server configuration.
- Other deployment-specific settings.

Refer to the actual configuration files before setting up production variables.

---

## 📡 API Documentation

### Base URL

**Local Development**

```text
http://localhost:5000
```

**Production**

```text
https://prisma-blog-api.vercel.app
```

### 🔑 Authentication APIs

| Method | Endpoint                  | Description                     |
| ------ | ------------------------- | ------------------------------- |
| POST   | `/api/auth/sign-up/email` | Register a new user             |
| POST   | `/api/auth/sign-in/email` | Sign in with email and password |
| POST   | `/api/auth/sign-out`      | Sign out the current user       |
| GET    | `/api/auth/get-session`   | Get current session             |

### 📝 Post APIs

| Method | Endpoint                      | Description         |
| ------ | ----------------------------- | ------------------- |
| POST   | `/api/posts`                  | Create a new post   |
| GET    | `/api/posts`                  | Get all posts       |
| GET    | `/api/posts/:id`              | Get a single post   |
| GET    | `/api/posts/author/:authorId` | Get posts by author |
| PATCH  | `/api/posts/:id`              | Update a post       |
| DELETE | `/api/posts/:id`              | Delete a post       |

**Supported Query Parameters**

```text
searchTerm
status
isFeatured
tags
page
limit
sortBy
sortOrder
```

### 💬 Comment APIs

| Method | Endpoint                           | Description            |
| ------ | ---------------------------------- | ---------------------- |
| POST   | `/api/posts/:postId/comments`      | Add a comment          |
| POST   | `/api/comments/:commentId/replies` | Reply to a comment     |
| GET    | `/api/posts/:postId/comments`      | Get comments of a post |
| GET    | `/api/comments/author/:authorId`   | Get comments by author |
| PATCH  | `/api/comments/:id`                | Update a comment       |
| DELETE | `/api/comments/:id`                | Delete a comment       |
| PATCH  | `/api/comments/:id/status`         | Update comment status  |

**Supported Query Parameters**

```text
page
limit
```

### 👤 User APIs

| Method | Endpoint                 | Description              |
| ------ | ------------------------ | ------------------------ |
| GET    | `/api/users/me`          | Get my profile           |
| PATCH  | `/api/users/me`          | Update my profile        |
| GET    | `/api/users`             | Get all users            |
| GET    | `/api/users/:id`         | Get a single user        |
| PATCH  | `/api/users/:id`         | Update a user            |
| DELETE | `/api/users/:id`         | Delete a user            |
| POST   | `/api/users/check-email` | Check email availability |

**Supported Query Parameters**

```text
searchTerm
role
status
page
limit
sortBy
sortOrder
```

### 📊 Statistics APIs

| Method | Endpoint                      | Description                |
| ------ | ----------------------------- | -------------------------- |
| GET    | `/api/statistics/overview`    | Get overall statistics     |
| GET    | `/api/statistics/growth`      | Get growth statistics      |
| GET    | `/api/statistics/top-content` | Get top-performing content |

---

## 🧪 Postman API Testing

The API endpoints can be tested using Postman.

### Postman Collection

```text
postman/Prisma-Blog-API.postman_collection.json
```

### How to Import

1. Open Postman.
2. Click the **Import** button.
3. Select the Postman collection JSON file.
4. Configure the API base URL.
5. Send requests and inspect the responses.

### Testing Modules

- Authentication
- User Management
- Post Management
- Comment Management
- Statistics

---

## 🛡️ Centralized Error Handling

The application uses a centralized global error-handling middleware to ensure consistent and predictable error responses.

### Supported Error Types

- Zod validation errors.
- Prisma unique constraint errors (`P2002`).
- Prisma record-not-found errors (`P2025`).
- Custom application errors.
- HTTP exceptions.
- Unexpected server errors.

### Standard Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errorSources": [
    {
      "path": "title",
      "message": "Title is required"
    }
  ],
  "stack": null
}
```

### Async Error Handling

A reusable `catchAsync` utility handles asynchronous controller errors without repeating `try-catch` blocks throughout the application.

---

## 🧰 Useful Commands

### Prisma Commands

**Generate Prisma Client**

```bash
npx prisma generate
```

**Open Prisma Studio**

```bash
npx prisma studio
```

**Create Database Migration**

```bash
npx prisma migrate dev --name migration_name
```

**Apply Production Migrations**

```bash
npx prisma migrate deploy
```

**Reset Development Database**

```bash
npx prisma migrate reset
```

### NPM Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm install`   | Install dependencies     |
| `npm run dev`   | Start development server |
| `npm run build` | Compile TypeScript       |

---

## ☁️ Deployment

The API is deployed on **Vercel**, with PostgreSQL configured as the database.

### Production Deployment Checklist

- Configure production environment variables.
- Set up the PostgreSQL database.
- Configure the Prisma PostgreSQL adapter.
- Generate Prisma Client.
- Apply production database migrations.
- Configure the production authentication URL and secrets.
- Deploy the application.
- Verify API endpoints.

**Live API:** [https://prisma-blog-api.vercel.app/](https://prisma-blog-api.vercel.app/)

---

## 👨‍💻 Author

\<p align="center">   \<strong>Monir\</strong>\<br/>   Full-Stack Web Developer in Progress \</p>

\<p align="center">   \<a href="[https://github.com/DeveloperMonirBD](https://github.com/DeveloperMonirBD)">     \<img src="[https://img.shields.io/badge/GitHub-DeveloperMonirBD-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-DeveloperMonirBD-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub"/>   \</a>   \<a href="[https://www.linkedin.com/](https://www.linkedin.com/)">     \<img src="[https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge\&logo=linkedin\&logoColor=white)" alt="LinkedIn"/>   \</a> \</p>

---

## ⭐ Show Your Support

If you find this project useful or interesting, please consider giving it a ⭐ on GitHub.

Your feedback and support are always appreciated!

\<p align="center">
&#x20; \<strong>Built with ❤️ using Node.js, TypeScript, Prisma & PostgreSQL.\</strong>
\</p>
