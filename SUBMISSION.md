# DocSpace - Assignment Submission

## Project Overview

DocSpace is a lightweight document editor built with React and Vite, with Supabase used for cloud document persistence.

## Source Code

The complete source code is included in this submission folder.

GitHub Repository:  
https://github.com/ShahdFayezNegm/docspace

## Live Deployment

Live Application:  
https://docspace-app.vercel.app/

The production deployment is hosted on Vercel.

## Documentation

- README.md - Setup instructions and project overview.
- ARCHITECTURE.md - Application architecture.
- AI_WORKFLOW.md - AI-assisted development workflow.

## Implemented Features

- Create documents.
- Edit document content.
- Rename documents.
- Delete documents.
- Rich text formatting.
- Import TXT and Markdown files.
- Cloud document persistence using Supabase.
- Automatic saving.
- Document content remains available after refreshing the page.

## Automated Tests

Backend tests were executed successfully.

- Test suites passed: 1
- Tests passed: 2
- Tests failed: 0

Run tests using:

```bash
cd server
npm test
```

Note: These tests cover the Express backend API. The production frontend uses Supabase for document persistence.

## Known Limitations

- Authentication is not implemented.
- Sharing is a session-only demonstration and does not provide real user authentication or secure per-user permissions.
- Real-time collaboration is not implemented.
- The current Supabase demo database policy allows public access to documents. It is not suitable for private or sensitive documents.
- Automated end-to-end tests for the production application have not been implemented.

## Verification

The deployed application was manually tested.

- Created a document.
- Entered document content.
- Confirmed the "Saved to cloud" status.
- Refreshed the page and confirmed that the document and its content remained available.

## Demo Video

Video walkthrough URL: To be added.

## Screenshots

Application screenshots will be included in the submission folder.