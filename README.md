# 🧠 Mnemonic — AI-Powered Memory Search Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF.svg)](https://vitejs.dev/)
[![ChromaDB](https://img.shields.io/badge/Vector%20DB-ChromaDB-FF6F00.svg)](https://www.trychroma.com/)
[![Google Gemini](https://img.shields.io/badge/LLM-Google%20Gemini-4285F4.svg)](https://ai.google.dev/)
[![Docker](https://img.shields.io/badge/Deploy-Docker%20Compose-2496ED.svg)](https://www.docker.com/)

**Mnemonic** is an AI-powered memory search engine and second-brain knowledge hub that transforms scattered personal digital data—notes, screenshots, PDF research papers, voice memos, articles, and code snippets—into an unified, semantically searchable intelligent workspace. 

Powered by **Google Gemini**, local dense embeddings, vector retrieval via **ChromaDB**, and multi-modal extraction pipelines, Mnemonic enables you to instantly search your past knowledge by meaning and converse directly with your personal memory archive.

---

## 📑 Table of Contents

- [Core Capabilities](#-core-capabilities)
- [System Architecture](#-system-architecture)
- [Multimodal Ingestion Pipeline](#-multimodal-ingestion-pipeline)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Docker Setup (Quickstart)](#method-1-docker-compose-turnkey)
  - [Manual Local Setup](#method-2-manual-local-development)
- [Environment Variables](#-environment-variables)
- [Author & License](#-author--license)

---

## ✨ Core Capabilities

### 🔍 Semantic & Natural Language Retrieval
Search memories using conceptual intent rather than exact keyword matches. Querying *"that paper about medical boundary segmentation"* accurately retrieves dermoscopy notebooks and PDFs even if the exact phrase isn't present.

### 💬 "Chat with Your Memories"
Ask questions, synthesize insights, and request summaries grounded strictly in your personal archive using **Google Gemini AI** with Retrieval-Augmented Generation (RAG).

### 🖼️ Multimodal Intelligence
- **Screenshots & Images**: Automated text extraction and scene understanding using **EasyOCR** and **OpenCV**.
- **Voice Memos & Audio**: Offline speech-to-text transcription powered by **OpenAI Whisper**.
- **Documents & PDFs**: High-fidelity text, metadata, and page extraction using **PyMuPDF** (`fitz`).

### ⚡ Hybrid Vector & Relational Storage
- **ChromaDB**: High-speed nearest-neighbor similarity search utilizing `sentence-transformers` dense embeddings.
- **PostgreSQL / SQLAlchemy**: Secure relational data modeling for user accounts, memory metadata, tags, timestamps, and session history.

### 🛡️ Production-Grade Security
- OAuth2 password bearer flow with secure JWT access tokens (`python-jose`).
- Salted password hashing with `passlib` & `bcrypt`.

---

## 🏛️ System Architecture

```text
┌────────────────────────────────────────────────────────┐
│                   React 18 Frontend                    │
│   (TypeScript + Vite + Tailwind/Modern Dark UI)        │
└───────────────────────────┬────────────────────────────┘
                            │ REST / JSON (Axios)
                            ▼
┌────────────────────────────────────────────────────────┐
│                 FastAPI REST Backend                   │
│  ├── Auth & Routing (JWT, Pydantic V2)                 │
│  ├── Ingestion Services (EasyOCR, Whisper, PyMuPDF)    │
│  └── Retrieval Agent (Gemini API + Prompt Pipeline)    │
└───────────────┬────────────────────────┬───────────────┘
                │                        │
                ▼                        ▼
     ┌─────────────────────┐  ┌─────────────────────┐
     │  PostgreSQL (v16)   │  │ ChromaDB Vector DB  │
     │  Metadata & Auth    │  │ Dense Embeddings    │
     └─────────────────────┘  └─────────────────────┘
```

---

## 📂 Project Structure

```text
mnemonic/
├── docker-compose.yml              # Multi-container orchestration (Postgres + Chroma)
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   │   ├── embeddings.py       # Sentence-transformer embedding generation
│   │   │   ├── extractors.py       # Multimodal OCR (EasyOCR), Whisper & PDF parsers
│   │   │   └── vector_db.py        # ChromaDB client & vector index operations
│   │   ├── api/
│   │   │   └── api_v1/             # Endpoints: /auth, /search, /memories, /chat
│   │   ├── core/
│   │   │   ├── config.py           # Application settings (Pydantic Settings)
│   │   │   └── security.py         # Passlib hashing & JWT token issuance
│   │   ├── database/               # SQLAlchemy engine & session maker
│   │   ├── models/                 # ORM entities (User, Memory, Tag)
│   │   ├── schemas/                # Pydantic request/response validation
│   │   ├── services/               # Memory and user business logic
│   │   └── main.py                 # FastAPI application factory
│   ├── pyproject.toml              # Project dependencies & Ruff config
│   └── requirements.txt            # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── components/             # Reusable UI components & layouts
    │   ├── context/                # Global state (AuthContext)
    │   ├── hooks/                  # Custom React hooks (useAuth)
    │   ├── pages/
    │   │   ├── Dashboard.tsx       # Main memory feed & activity stats
    │   │   ├── Search.tsx          # Real-time semantic memory search
    │   │   ├── Chat.tsx            # Conversational Q&A interface with memories
    │   │   ├── Upload.tsx          # Drag-and-drop multimodal upload center
    │   │   └── Settings.tsx        # Profile & configuration view
    │   ├── services/               # API clients (authService, memoryService)
    │   └── types/                  # TypeScript interface definitions
    ├── package.json                # Frontend dependencies & scripts
    └── vite.config.ts              # Vite configuration
```

---

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite, CSS3/Tailwind
- **Backend Framework:** FastAPI, Uvicorn
- **AI & ML:** Google Gemini (`google-generativeai`), Sentence-Transformers, OpenAI Whisper, EasyOCR, OpenCV
- **Databases:** ChromaDB (Vector Store), PostgreSQL (Relational DB) with SQLAlchemy 2.0
- **Parsing:** PyMuPDF (`fitz`), Python-Multipart
- **Authentication:** OAuth2 with JWT, BCrypt

---

## 🚀 Getting Started

### Method 1: Docker Compose (Turnkey Infrastructure)

1. Clone the repository:
   ```bash
   git clone https://github.com/muhammadumerrafiq/mnemonic.git
   cd mnemonic
   ```
2. Start the database and vector store containers:
   ```bash
   docker-compose up -d
   ```
   This provisions **PostgreSQL** on port `5432` and **ChromaDB** on port `8000`.

---

### Method 2: Manual Local Development

#### 1. Backend Setup
1. Open a terminal in `backend/`:
   ```bash
   cd backend
   python -m venv venv
   # Windows
   .\venv\Scripts\Activate.ps1
   # Linux / macOS
   source venv/bin/activate
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Set up environment variables (copy `.env.example` to `.env` and fill your Gemini API key):
   ```bash
   cp .env.example .env
   ```
4. Start the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   *Interactive API Swagger docs are available at `http://localhost:8000/docs`.*

#### 2. Frontend Setup
1. In a separate terminal, navigate to `frontend/`:
   ```bash
   cd frontend
   npm install
   ```
2. Start the Vite dev server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:5173`.

---

## ⚙️ Environment Variables

Create a `backend/.env` file with the following variables:

```env
# Application
PROJECT_NAME="Mnemonic"
API_V1_STR="/api/v1"
SECRET_KEY="your-super-secret-jwt-key"
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# AI Models & Keys
GEMINI_API_KEY="your-google-gemini-api-key"

# Databases
DATABASE_URL="postgresql://postgres:postgres_password@localhost:5432/mnemonic_db"
CHROMA_SERVER_HOST="localhost"
CHROMA_SERVER_PORT="8000"
```

---

## 👤 Author & License

- **Developer:** [Muhammad Umer Rafiq](https://github.com/muhammadumerrafiq)
- **License:** Open-sourced under the [MIT License](LICENSE).
