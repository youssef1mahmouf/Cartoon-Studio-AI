# Pipeline Automation Report - Cartoon Studio AI

## Pipeline Overview

The Cartoon Studio AI pipeline manages the complete cartoon production workflow from script to final rendered video.

## Pipeline Stages

1. **Script Analysis** — Parse script, extract scenes and characters
2. **Scene Extraction** — Break script into numbered scenes with descriptions
3. **Character Generation** — Create character profiles and generate character images
4. **Background Generation** — Generate background images for each scene
5. **Voice Generation** — Generate character voices using Kokoro/Piper TTS
6. **Render Assembly** — Assemble scenes, characters, voices into final video using FFmpeg

## API Endpoints

All pipeline endpoints are under `/api/v1/pipeline/`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/pipeline/jobs` | List all pipeline jobs (optionally filtered by episode) |
| GET | `/api/v1/pipeline/jobs/{job_id}` | Get a specific pipeline job with steps |
| POST | `/api/v1/pipeline/jobs` | Create a new pipeline job for an episode |
| PATCH | `/api/v1/pipeline/jobs/{job_id}` | Update a pipeline job (status, current_step, progress) |
| GET | `/api/v1/pipeline/status/{job_id}` | Get pipeline job status |
| POST | `/api/v1/pipeline/cancel/{job_id}` | Cancel a pipeline job |

## Default Pipeline Steps

When a pipeline job is created, the following steps are automatically initialized:

1. Script Analysis
2. Scene Extraction
3. Character Generation
4. Background Generation
5. Voice Generation
6. Render Assembly

## State Management

**Frontend**: `frontend/store/pipelineStore.ts` — Zustand store managing:
- `jobs`: List of pipeline jobs
- `activeJob`: Currently selected job
- `fetchJobs(episodeId?)`: Fetch jobs, optionally filtered by episode
- `fetchJob(id)`: Fetch a specific job
- `createJob(data)`: Create a new pipeline job
- `updateJob(id, data)`: Update job status/progress
- `getStatus(jobId)`: Get job status
- `cancelJob(jobId)`: Cancel a job

## Files

- `backend/api/v1/endpoints.py` — Pipeline job CRUD endpoints
- `database/Models.py` — PipelineJob and PipelineStep SQLAlchemy models
- `frontend/store/pipelineStore.ts` — Zustand state management
- `frontend/types/Pipeline.ts` — TypeScript type definitions
- `frontend/lib/api/pipelineApi.ts` — Axios API service

## Integration

Pipeline connects to:
- Scripts (via episode)
- Scenes (via episode)
- Characters (via project)
- Backgrounds (via project)
- Voices (via character)
- Renders (via episode)