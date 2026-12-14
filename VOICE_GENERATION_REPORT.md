# Voice Generation System Report

## Overview

The Cartoon Studio AI voice generation system generates character voices using TTS (Text-to-Speech) with Kokoro as the primary provider and Piper as the fallback.

## Backend API Endpoints

Voice management endpoints are in `backend/api/v1/endpoints.py`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/voices` | List all voices |
| POST | `/api/v1/voices` | Create a new voice |
| GET | `/api/v1/voices/{voice_id}` | Get a specific voice |
| PATCH | `/api/v1/voices/{voice_id}` | Update a voice |
| DELETE | `/api/v1/voices/{voice_id}` | Delete a voice |

## Frontend State Management

**File**: `frontend/store/voiceStore.ts` — Zustand store managing:
- `voices`: List of voices
- `activeVoice`: Currently selected voice
- `fetchVoices(characterId?)`: Fetch voices, optionally filtered by character
- `createVoice(data)`: Create a new voice
- `updateVoice(id, data)`: Update a voice
- `deleteVoice(id)`: Delete a voice

**File**: `frontend/lib/api/voiceApi.ts` — Axios API service:
- `getVoices(characterId?)` — GET /api/v1/voices
- `createVoice(data)` — POST /api/v1/voices
- `getVoice(id)` — GET /api/v1/voices/{id}
- `updateVoice(id, data)` — PATCH /api/v1/voices/{id}
- `deleteVoice(id)` — DELETE /api/v1/voices/{id}

## Provider Configuration

### Primary: Kokoro TTS
- Location: `backend/providers/kokoro.py`
- High-quality neural TTS

### Fallback: Piper TTS
- Location: `backend/providers/piper.py`
- Lightweight, fast TTS
- Used when Kokoro is unavailable

## Storage Structure

Voice audio files are stored at:
```
assets/voices/{character_id}/{episode_id}/generated/
```

## Database Model

**Voice** model in `database/Models.py`:
- `id`: String (UUID, primary key)
- `character_id`: String (ForeignKey to characters)
- `voice_provider`: String (kokoro or piper)
- `audio_path`: String (path to generated audio file)
- `created_at`: DateTime

## Frontend Page

**File**: `frontend/app/voices/page.tsx` — Currently a placeholder stub with no voice listing or generation form.

## Integration

Voice generation connects to:
- Characters (via character_id)
- Episodes (via character → episode relationship)
- Pipeline (Voice Generation step)

## Current Status

- ✅ Backend CRUD endpoints fully implemented
- ✅ Frontend store connected to API
- ⚠️ Frontend page is placeholder stub
- ⚠️ No actual TTS integration (requires API keys and model downloads)
- ⚠️ Voice generation not yet functional end-to-end
