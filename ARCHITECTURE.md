# DocSpace - Architecture Note

## 1. Overview

DocSpace is a lightweight document management application built with React and Vite, with Supabase providing cloud document persistence.

The application allows users to create, edit, rename, delete, and import documents.

## 2. Architecture

The production application uses a React frontend connected directly to Supabase.

```text
User
  |
  v
React Frontend (Vite)
  |
  | Supabase Client
  v
Supabase Data API
  |
  v
PostgreSQL Database
(documents table)
```

The repository also includes a Node.js/Express backend used for local API development and automated testing.

## 3. Frontend

The frontend is responsible for:
- Rendering the document workspace.
- Managing the selected document.
- Providing rich text editing using Tiptap.
- Handling document creation, renaming, and deletion.
- Importing TXT and Markdown files.
- Communicating with Supabase for document persistence.

## 4. Backend

The repository includes an Express API that provides:
- GET /api/documents
- POST /api/documents
- PUT /api/documents/:id
- DELETE /api/documents/:id

The backend validates required document titles and generates unique document IDs.

Note: The production frontend currently uses Supabase directly rather than these Express endpoints.

## 5. Data Persistence

The production application stores documents in a Supabase PostgreSQL table named `documents`.

The table includes:
- id
- title
- content
- created_at
- updated_at

The frontend loads documents from Supabase and saves document changes to the database.

Document content is stored as HTML to preserve rich text formatting.

Row Level Security (RLS) is enabled. However, the current demo policy allows public access to documents. Authentication and private per-user access policies have not been implemented.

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

Two backend tests passed successfully.

The production frontend has also been manually tested for document creation, cloud saving, and persistence after refreshing the page.

## 9. Deployment

The frontend is deployed on Vercel:

https://docspace-app.vercel.app/

Supabase provides the production database.

## 10. Future Improvements

- User authentication.
- Secure per-user document access.
- Persistent sharing and access control.
- Real-time collaboration using WebSockets or Supabase Realtime.
- Automated frontend and end-to-end tests.
- Improved database security policies.