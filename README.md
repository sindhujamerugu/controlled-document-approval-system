# Controlled Document Approval System

## Overview

The Controlled Document Approval System is a full-stack web application developed as part of the ElevateBox Engineering Challenge.

The application provides a secure document approval workflow where users can create, review, approve, publish, and archive documents based on role-based permissions. Every workflow action is recorded in an audit log to ensure traceability, accountability, and data integrity.

---

## Features

- User Authentication
- Role-Based Authorization
- Create Documents
- Edit Draft Documents
- Submit Documents for Review
- Approve Documents
- Reject Documents with Comments
- Publish Approved Documents
- Archive Documents
- Audit Logging
- Profile Management

---

## User Roles

### Author

- Create documents
- Edit own draft documents
- Submit documents for review

### Reviewer

- Review submitted documents
- Approve documents
- Reject documents with comments

### Admin

- Publish approved documents
- Archive documents

---

## Document Workflow

```text
Draft
   │
   ▼
Submitted
   │
   ▼
Approved
   │
   ▼
Published
   │
   ▼
Archived
```

Rejected documents are returned to the Author for modifications before being submitted again.

---

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM

### Backend

- Node.js
- Express.js
- TypeScript
- Prisma ORM

### Database

- PostgreSQL

---

## Project Structure

```text
Controlled-Document-Approval-System
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── prisma
│   ├── src
│   ├── package.json
│   └── .env
│
├── screenshots
│
├── README.md
└── .gitignore
```

---

## Backend Setup

Install dependencies.

```bash
cd server
npm install
```

Create a `.env` file inside the **server** directory.

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
PORT=3000
```

Run database migrations.

```bash
npx prisma migrate dev
```

Start the backend server.

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:3000
```

---

## Frontend Setup

Install dependencies.

```bash
cd client
npm install
```

Start the frontend development server.

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Login Credentials

Use the following seeded user accounts to access the application.

| Role | Email | Password |
|------|-------|----------|
| Author | sridevi@gmail.com | sridevi123 |
| Reviewer | anjani@gmail.com | anjani123 |
| Admin | suresh@gmail.com | suresh123 |

---

## Audit Logging

The system records every workflow action, including:

- Document Creation
- Document Update
- Document Submission
- Document Approval
- Document Rejection
- Document Publication
- Document Archiving

Each audit record contains:

- User
- Action
- Timestamp
- Previous Status
- Current Status
- Comment (when applicable)

---

## Design Decisions

- Authentication is required for all protected operations.
- Role-based permissions are enforced on the server.
- Invalid workflow state transitions are rejected.
- Audit records and document state changes are executed within a single database transaction.
- Published and archived documents cannot be modified through normal workflows.
- Business rules are validated on the backend instead of relying only on the frontend.

---

## Future Improvements

- Optimistic Concurrency Control
- Search and Filtering
- Email Notifications
- File Attachments
- Docker Support
- Automated Testing

---

## Screenshots

### Login Page

![Login Page](./screenshots/login.png)

### Registration Page

![Registration Page](./screenshots/register.png)

### Author Dashboard

![Author Dashboard](./screenshots/author-page.png)

### Reviewer Dashboard

![Reviewer Dashboard](./screenshots/reviewer-page.png)

### Create Document

![Create Document](./screenshots/create-doc.png)

### Audit Log

![Audit Log](./screenshots/audit-log.png)

### Admin Dashboard

![Admin Dashboard](./screenshots/admin-page.png)

---

## Conclusion

This project demonstrates a secure document approval workflow with role-based access control, workflow validation, and audit logging. The implementation emphasizes correctness, maintainability, and server-side enforcement of business rules.

---

## Author

**Merugu Sindhuja**

Bachelor of Technology in Computer Science and Engineering

VNR VJIET

---

## License

This project was developed as part of the ElevateBox Engineering Challenge.