# DocSpace

A lightweight document editor built with React, Vite, and Supabase.

**Live Application:** https://docspace-app.vercel.app/

**GitHub Repository:** https://github.com/ShahdFayezNegm/docspace

## Features

- Create new documents.
- Edit document titles and content.
- Rich text formatting: Bold, Italic, Underline.
- Headings and bullet/numbered lists.
- Import TXT and Markdown files.
- Delete documents.
- Automatic saving to Supabase.
- Document persistence after page refresh.
- Demo sharing interface (session-only, not persistent).

## Tech Stack

### Frontend
- React
- Vite
- Tiptap
- Lucide React
- Supabase JavaScript Client

### Database
- Supabase
- PostgreSQL
- Row Level Security (RLS)

### Backend and Testing
- Node.js
- Express
- JSON file storage for the local backend
- Jest
- Supertest

## Project Structure

```text
docspace/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── supabase.js
│   ├── package.json
│   └── .env.example
├── server/
│   ├── index.js
│   ├── index.test.js
│   └── package.json
├── README.md
├── ARCHITECTURE.md
├── AI_WORKFLOW.md
└── SUBMISSION.md
```

## Requirements

- Node.js
- npm
- A Supabase project for cloud persistence

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/ShahdFayezNegm/docspace.git
cd docspace
```

### 2. Configure Supabase

Create a Supabase project and configure the required `documents` table.

Create a `client/.env` file with:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Use your own Supabase project URL and publishable key. Never expose a Supabase secret key in frontend environment variables.

### 3. Install and run the frontend

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in your terminal, usually:

http://localhost:5173

### 4. Run the local Express backend (optional)

Open another terminal:

```bash
cd server
npm install
npm start
```

The local Express backend runs at:

http://localhost:3001

Note: The production frontend uses Supabase directly for document persistence rather than the Express API.

## Running Tests

From the server directory:

```bash
npm test
```

The current backend test suite contains two tests.

## Local Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/documents | Get all documents |
| POST | /api/documents | Create a document |
| PUT | /api/documents/:id | Update a document |
| DELETE | /api/documents/:id | Delete a document |

These endpoints belong to the local Express backend.

## Data Storage

The production application stores documents in a Supabase PostgreSQL database.

Document content is stored as HTML to preserve rich text formatting.

The local Express backend uses JSON file storage for its own API implementation and tests.

## Deployment

The frontend is deployed using Vercel:

https://docspace-app.vercel.app/

Supabase provides the production database.

## Known Limitations

- Authentication and multi-user access control are not implemented.
- The current Supabase demo policy allows public access to documents. Do not store private or sensitive information.
- Sharing is a session-only frontend demonstration.
- Real-time collaborative editing is not implemented.
- Only TXT and Markdown file imports are supported.
- Automated end-to-end frontend tests are not implemented.

## Future Improvements

- User authentication and authorization.
- Secure per-user document access.
- Persistent document sharing and permissions.
- Real-time collaboration.
- Automated frontend and end-to-end tests.
- Improved database security policies.