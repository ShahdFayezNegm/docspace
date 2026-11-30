
# AI Workflow Note

## 1. AI Tools Used

AI assistance was used during development to:
- Plan the application structure.
- Help implement frontend components.
- Build backend API endpoints.
- Troubleshoot errors and improve code.
- Prepare project documentation.
- Create and configure automated tests.

## 2. Where AI Helped

AI assistance supported the implementation of:
- React document workspace.
- Rich text editing with Tiptap.
- Express REST API.
- Document creation, editing, renaming, and deletion.
- TXT and Markdown file imports.
- Backend API tests using Jest and Supertest.

## 3. Developer Decisions and Modifications

The generated code was reviewed and integrated into the project.

Implementation decisions included:
- Using Express for the backend API.
- Using JSON file storage for document persistence.
- Using Tiptap for rich text editing.
- Keeping the application architecture simple within the assignment time limit.

## 4. Verification

The application was manually tested for:
- Creating documents.
- Editing document content.
- Renaming documents.
- Deleting documents.
- Importing TXT files.
- Preserving documents after refreshing the browser.

Automated backend tests were executed successfully.

Test results:
- 1 test suite passed.
- 2 tests passed.
- 0 tests failed.

## 5. Limitations and Honest Assessment

The following features remain incomplete:
- User authentication.
- Persistent sharing permissions.
- Real-time collaborative editing.
- Production deployment.

The sharing interface is currently a session-only demonstration.

## 6. Next Steps

Future development should focus on:
- Implementing authentication.
- Adding persistent document permissions.
- Supporting real-time collaboration.
- Migrating JSON storage to a database.
- Deploying the application to production.
