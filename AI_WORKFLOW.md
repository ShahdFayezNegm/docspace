# AI Workflow Note

## 1. AI Tools Used

ChatGPT was used as an AI development assistant during the assignment.

AI assistance was used to:
- Plan and organize the application structure.
- Help implement and improve frontend components.
- Assist with backend API implementation.
- Integrate Supabase for cloud document persistence.
- Troubleshoot development and deployment issues.
- Configure environment variables and deployment settings.
- Prepare and review project documentation.

## 2. Where AI Helped

AI assistance supported work on:
- React document workspace.
- Rich text editing with Tiptap.
- Express REST API.
- Document creation, editing, renaming, and deletion.
- TXT and Markdown file imports.
- Backend API tests using Jest and Supertest.
- Supabase client integration and document persistence.
- Vercel production deployment.

## 3. Developer Decisions and Modifications

AI-generated suggestions and code were reviewed and integrated into the project.

Key implementation decisions included:
- Using React and Vite for the frontend.
- Using Tiptap for rich text editing.
- Keeping the Express backend in the repository for local API development and testing.
- Using Supabase PostgreSQL for production document persistence.
- Deploying the frontend through Vercel.
- Keeping the implementation focused on the assignment requirements and available development time.

The production frontend communicates directly with Supabase rather than using the Express API.

## 4. Verification

The application was manually tested for:
- Creating documents.
- Editing document content.
- Renaming documents.
- Deleting documents.
- Importing TXT and Markdown files.
- Saving documents to Supabase.
- Preserving document content after refreshing the browser.

The deployed production application was opened and tested. A document was created, edited, and confirmed to remain available after a page refresh.

Automated backend tests were executed successfully.

Test results:
- 1 test suite passed.
- 2 tests passed.
- 0 tests failed.

## 5. Limitations and Honest Assessment

The following features remain incomplete:
- User authentication.
- Secure, persistent sharing permissions between users.
- Real-time collaborative editing.
- Automated end-to-end frontend tests.

The sharing interface is currently a session-only demonstration.

The current Supabase demo policy allows public access to documents. The application is a prototype and should not be used to store private or sensitive information.

## 6. Next Steps

Future development should focus on:
- Implementing user authentication.
- Adding secure per-user document access.
- Implementing persistent sharing permissions.
- Supporting real-time collaboration.
- Adding automated frontend and end-to-end tests.
- Improving database security policies.