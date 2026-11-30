
# DocSpace

A lightweight document editor built with React and Node.js.

## Features

- Create new documents.
- Edit document titles and content.
- Rich text formatting: Bold, Italic, Underline.
- Headings and bullet/numbered lists.
- Import TXT and Markdown files.
- Delete documents.
- Automatic saving to the backend.
- Document persistence after page refresh.
- Demo sharing interface (session-only, not persistent).

## Tech Stack

### Frontend
- React
- Vite
- Tiptap
- Lucide React

### Backend
- Node.js
- Express
- JSON file storage

### Testing
- Jest
- Supertest

## Project Structure

```text
docspace/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── index.js
│   ├── index.test.js
│   ├── documents.json
│   └── package.json
└── README.md
```

## Requirements

- Node.js
- npm

## Installation

### 1. Backend

```bash
cd server
npm install
npm start
```

The backend runs at:

http://localhost:3001

### 2. Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in your terminal, usually:

http://localhost:5173

## Running Tests

From the server directory:

```bash
npm test
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/documents | Get all documents |
| POST | /api/documents | Create a document |
| PUT | /api/documents/:id | Update a document |
| DELETE | /api/documents/:id | Delete a document |

## Data Storage

Documents are stored in `server/documents.json`.

The backend is the source of truth for document persistence.

## Known Limitations

- The backend currently uses local JSON file storage.
- Authentication and multi-user access control are not implemented.
- Sharing is a session-only frontend demonstration.
- Real-time collaborative editing is not implemented.
- Only TXT and Markdown file imports are supported.

## Future Improvements

- User authentication and authorization.
- Persistent document sharing and permissions.
- Real-time collaboration.
- Database integration.
- Production deployment.
