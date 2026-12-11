# AuthorAI

AuthorAI is a full-stack AI-assisted ebook writing workspace. It helps writers turn an idea into a structured book, draft and edit chapters, and prepare their work for reading or export.

## Abstract

Planning and drafting a book often means moving between separate tools for outlining, writing, organizing chapters, and sharing a finished manuscript. AuthorAI brings those steps into one application. Writers can create and manage books, use generative AI to develop outlines and chapter drafts, revise content in a Markdown editor, and export or listen to their work.

## Why this project

The project explores how AI can support the early and repetitive parts of writing while keeping the writer in control of the book. Instead of producing a finished book in one step, AuthorAI gives writers a workspace to shape an idea, build it chapter by chapter, edit the generated material, and keep the project organized.

## Core features

- Create an account, sign in, and manage a personal profile.
- Create, edit, organize, and delete books and chapters.
- Generate a chapter outline from a topic, description, style, and chapter count using Google Gemini.
- Generate chapter drafts and edit them in a Markdown editor.
- Add and update book cover images.
- Export a book as PDF or DOCX.
- Generate an MP3 audiobook for a chapter or a full book.
- View and play generated audiobook audio in the application.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| AI writing | Google Gemini API (`@google/genai`) |
| Book exports | PDFKit, `docx`, `markdown-it` |
| Audiobooks | `node-gtts` |
| Uploads | Multer |

## End-to-end workflow

1. Create an account or sign in. AuthorAI stores user accounts in MongoDB and protects book and writing endpoints with a JWT.
2. Create a book by entering its title and author, then add book details and a cover if desired.
3. Build a plan by entering a topic, optional description, writing style, and desired number of chapters. The backend asks Gemini for a chapter outline.
4. Generate or write chapter content. AI-generated drafts can be revised in the Markdown editor, and chapters can be updated as the book changes.
5. Read the book in the application, generate an MP3 audiobook for a chapter or the full book, or export it as PDF or DOCX.

## Requirements

- Node.js 20 or newer and npm.
- A MongoDB database, either local or hosted.
- A Google Gemini API key for AI outline and chapter generation.
- An internet connection for Gemini requests and Google Text-to-Speech audiobook generation.

## Run locally

### 1. Configure the backend

From the repository root:

```bash
cd backend
npm install
```

Create `backend/.env` using the example below. `MONGO_URI` should be the MongoDB connection URI without a database name at the end; the backend appends `/ebook_creator`.

```env
MONGO_URI=mongodb://127.0.0.1:27017
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_google_gemini_api_key
PORT=8000
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

The API listens on `http://localhost:8000`.

### 2. Start the frontend

Open another terminal at the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend currently sends API requests to `http://localhost:8000`.

### Other useful commands

In `frontend/`:

```bash
npm run build
npm run lint
```

## Project structure

```text
authorai/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controller/      # Authentication, books, AI, exports, audiobooks
│   ├── middlewares/     # Authentication and file uploads
│   ├── Models/          # Mongoose models
│   ├── routes/          # Express API routes
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # UI, editor, dashboard, and book views
        ├── context/     # Authentication state
        ├── pages/       # Application pages
        └── utils/       # API paths and helpers
```

## Security and generated files

Keep API keys, database credentials, and JWT secrets in `backend/.env`. Environment files and user-generated files in `backend/uploads/` are excluded by `.gitignore`; do not commit real credentials or personal book content. The repository includes dependency lockfiles for the frontend and backend.

## License

No license has been added yet. Contact the project owner before reusing or distributing this project.
