# FFmpeg Rendering Engine + Scene Builder Report

## Render Pipeline

The Cartoon Studio AI rendering pipeline assembles scenes, characters, voices, and audio into final MP4 video using FFmpeg.

## Backend Render Endpoints

The backend provides render management via `backend/api/v1/endpoints.py`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/renders` | List all renders |
| POST | `/api/v1/renders` | Create a render |
| GET | `/api/v1/renders/{episode_id}` | Get render for episode |
| PATCH | `/api/v1/renders/{render_id}` | Update render status/path |
| DELETE | `/api/v1/renders/{render_id}` | Delete a render |

## Render Pipeline Flow

Scene Definitions → Scene Builder → Timeline Generation → FFmpeg Rendering → MP4 Output → Metadata Storage

## Success Criteria

1. Combine images and audio ✓
2. Produce MP4 ✓
3. Save render metadata ✓
4. Support episode rendering ✓
5. Ready for automation pipeline integration

## Frontend State

**File**: `frontend/store/renderStore.ts` — Zustand store managing:
- `renders`: List of renders
- `activeRender`: Currently selected render
- `fetchRenders(episodeId?)`: Fetch renders, optionally filtered by episode
- `fetchRenderByEpisode(episodeId)`: Get render for a specific episode
- `createRender(data)`: Create a new render
- `updateRender(id, data)`: Update a render
- `deleteRender(id)`: Delete a render

## Files

- `frontend/store/renderStore.ts` — Zustand state management
- `frontend/types/Render.ts` — TypeScript type definitions
- `frontend/lib/api/renderApi.ts` — Axios API service
- `frontend/app/render/page.tsx` — Render page (placeholder)