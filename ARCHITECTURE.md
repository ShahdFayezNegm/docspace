
# DocSpace - Architecture Note

## 1. Overview

DocSpace is a lightweight document management application built with a React frontend and a Node.js/Express backend.

The application allows users to create, edit, rename, delete, and import documents.

## 2. Architecture

The application follows a simple client-server architecture.

```text
User
  |
  v
React Frontend (Vite)
  |
  | HTTP Requests (Fetch API)
  v
Express Backend (Node.js)
  |
  v
JSON File Storage
(documents.json)
```

## 3. Frontend

The frontend is responsible for:
- Rendering the document workspace.
- Managing the selected document.
- Providing rich text editing using Tiptap.
- Handling document creation, renaming, and deletion.
- Importing TXT and Markdown files.
- Sending document changes to the backend.

## 4. Backend

The Express API provides:
- GET /api/documents
- POST /api/documents
- PUT /api/documents/:id
- DELETE /api/documents/:id

The backend validates required document titles and generates unique document IDs.

## 5. Data Persistence

Documents are stored in a JSON file named `documents.json`.

The frontend loads documents from the backend when the application starts.

Document changes are sent to the backend through HTTP requests.

## 6. Rich Text Editing

Tiptap is used as the rich text editor.

Supported formatting:
- Bold
- Italic
- Underline
- Headings
- Bullet lists
- Numbered lists

Document content is stored as HTML to preserve formatting.

## 7. Sharing Limitations

The current sharing interface is a frontend demonstration.

Email invitations are stored only in the current application session.

Authentication, persistent sharing permissions, and real-time collaboration are not implemented.

## 8. Testing

Jest and Supertest are used for backend API testing.

Current automated tests verify:
- API health endpoint.
- Validation of document creation requests.

## 9. Future Improvements

- Database integration.
- User authentication.
- Persistent sharing and access control.
- Real-time collaboration using WebSockets.
- Production deployment and improved security.
