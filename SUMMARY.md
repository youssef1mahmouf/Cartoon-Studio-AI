# Cartoon Studio AI - Project Summary

## Project Overview

Cartoon Studio AI is a modular, scalable platform for creating animated cartoons from scripts. The system encompasses the entire production pipeline from script writing to final video rendering and export.

## Technology Stack

### Frontend
- Next.js 14 with App Router
- React 18
- TypeScript
- TailwindCSS
- Zustand (state management)
- Axios (API client)

### Backend
- FastAPI (Python 3.11+)
- SQLAlchemy (ORM)
- SQLite (development) / PostgreSQL (production ready)

### AI & Rendering
- OpenRouter for text generation (DeepSeek, Qwen, Llama, Gemma)
- Pollinations / HuggingFace for image generation
- Kokoro / Piper for TTS voice generation
- FFmpeg for video rendering

## Core Features

1. **Project Management** — Create and manage multiple cartoon projects
2. **Episode Management** — Organize episodes within projects
3. **Script Writing** — Write and edit scripts
4. **Script Analysis** — AI-powered script analysis for scene and character extraction
5. **Scene Extraction** — Automatic scene detection and numbering
6. **Character Extraction** — Identify and catalog characters from scripts
7. **Image Generation** — Generate characters and backgrounds using AI
8. **Voice Generation** — Generate character voices using Kokoro/TTS
9. **Scene Assembly** — Build scenes with characters and backgrounds
10. **Rendering** — Render final episodes using FFmpeg
11. **MP4 Export** — Export final videos in MP4 format

## API Endpoints

| Resource | Endpoints |
|----------|-----------|
| Projects | GET/POST/PUT/DELETE /api/v1/projects |
| Episodes | GET/POST/PATCH/DELETE /api/v1/episodes |
| Scenes | GET/POST/PATCH/DELETE /api/v1/scenes |
| Characters | GET/POST/PATCH/DELETE /api/v1/characters |
| Backgrounds | GET/POST/PATCH/DELETE /api/v1/backgrounds |
| Voices | GET/POST/PATCH/DELETE /api/v1/voices |
| Assets | GET/POST /api/v1/assets |
| Renders | GET/POST/PATCH/DELETE /api/v1/renders |
| Scripts | GET/POST/PATCH/DELETE /api/v1/scripts |
| Pipeline | GET/POST/PATCH/DELETE /api/v1/pipeline/jobs |

## Database Models

11 SQLAlchemy ORM models:
- Project, Episode, Scene, Character, Background, Voice, Asset, Render, Script, PipelineStep, PipelineJob

## Current Status

- ✅ Backend API fully functional with all CRUD endpoints
- ✅ Backend tests pass (`python test_backend.py`)
- ✅ Frontend projects page fully connected to backend API
- ⚠️ 7 of 10 frontend pages are placeholder stubs
- ⚠️ Frontend tsconfig.json has `ignoreDeprecations: "6.0"` causing TS5103
- ⚠️ No frontend tests
- ⚠️ AI provider integrations need API keys configured

## Getting Started

```bash
# 1. Install frontend dependencies
cd frontend && npm install

# 2. Start both servers
npm start

# 3. Open http://localhost:3002 in your browser
```

## Backend Testing

```bash
python test_backend.py
```
