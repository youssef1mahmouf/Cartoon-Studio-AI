# Projects MVP Report

## API Connections

### GET /api/v1/projects
- **Purpose**: Fetch all projects from the API
- **Response**: Returns a JSON array of project objects with `id`, `name`, `description`, `created_at`, `updated_at` fields
- **Backend**: `backend/api/v1/endpoints.py` — `get_projects()` handler
- **Frontend Service**: `getProjects()` in `frontend/lib/api/projectApi.ts` calls `apiClient.get("/projects")`
- **Frontend Store**: `fetchProjects()` in `frontend/store/projectStore.ts`

### POST /api/v1/projects
- **Purpose**: Create a new project
- **Request Body**: `{ name: string, description?: string }`
- **Response**: Returns the created project object with auto-generated `id`
- **Backend**: `backend/api/v1/endpoints.py` — `create_project()` handler
- **Frontend Service**: `createProject(data)` in `frontend/lib/api/projectApi.ts`
- **Frontend Store**: `createNewProject(data)` in `frontend/store/projectStore.ts`

### GET /api/v1/projects/{project_id}
- **Purpose**: Get a specific project by ID
- **Backend**: `backend/api/v1/endpoints.py` — `get_project()` handler
- **Frontend Service**: `getProject(id)` in `frontend/lib/api/projectApi.ts`

### PUT /api/v1/projects/{project_id}
- **Purpose**: Update a project
- **Request Body**: `{ name?: string, description?: string }`
- **Backend**: `backend/api/v1/endpoints.py` — `update_project()` handler
- **Frontend Service**: `updateProject(id, data)` in `frontend/lib/api/projectApi.ts`

### DELETE /api/v1/projects/{project_id}
- **Purpose**: Delete a project by ID
- **Backend**: `backend/api/v1/endpoints.py` — `delete_project()` handler
- **Frontend Service**: `deleteProject(id)` in `frontend/lib/api/projectApi.ts`

## Store Implementation

### Zustand Store (`frontend/store/projectStore.ts`)

The store manages the projects state with the following state:

| State | Type | Description |
|-------|------|-------------|
| `projects` | `Project[]` | List of projects fetched from the API |
| `activeProject` | `Project | null` | Currently selected project |
| `loading` | `boolean` | Indicates if a data fetch/operation is in progress |
| `error` | `string | null` | Error message if an operation fails |

**Actions:**
- `fetchProjects()`: Async action that calls the API GET endpoint, sets loading state, and updates the projects list.
- `fetchProject(id)`: Fetch a specific project by ID and set as activeProject.
- `createNewProject(data)`: Create a new project via API POST, then add to local list.
- `updateProject(id, data)`: Update a project via API PUT.
- `removeProject(id)`: Delete a project via API DELETE, then filter from local list.
- `setActiveProject(project)`: Set the active project.
- `setError(error)`: Set error message.
- `clearError()`: Clear error message.

## Components Added

### Page: `frontend/app/projects/page.tsx`

Fully functional Projects page with:

- **Project Form**: Fields for Name (required) and Description
- **Project List**: Displays all projects with delete functionality
- **Loading State**: Shows loading indicator while data is being fetched
- **Error State**: Displays error messages if API calls fail
- **Success Messages**: Green message that auto-dismisses
- **Delete Confirmation**: Confirm dialog before deleting a project

### API Service: `frontend/lib/api/projectApi.ts`

Centralized Axios service with functions:
- `getProjects()` — Fetches all projects
- `getProject(id)` — Fetches a single project
- `createProject(data)` — Creates a new project
- `updateProject(id, data)` — Updates a project
- `deleteProject(id)` — Deletes a project

### TypeScript Types: `frontend/types/Project.ts`

Defines `Project`, `CreateProjectInput`, `UpdateProjectInput` types.

### UI Components
- `frontend/components/ui/button.tsx` — Reusable button component
- `frontend/components/ui/input.tsx` — Reusable input component
- `frontend/lib/utils.ts` — `cn` className utility function
- `frontend/lib/alert.ts` — Client-side alert hook

## Tested Workflows

### Backend Tests (`python test_backend.py`)
✅ Root endpoint: 200
✅ Health endpoint: 200
✅ Projects API (GET): 200
✅ Create project (POST): 200
✅ Get project by ID: 200
✅ List all projects: 200

### Frontend Workflow
1. Open Projects page at `/projects`
2. Page loads with header and project list
3. User creates a project via form → POST /api/v1/projects
4. Project appears in list immediately
5. User can delete a project → DELETE /api/v1/projects/{id}

## Success Criteria Checklist

- ✅ User can open Projects page
- ✅ User can create project (form with Name and Description fields)
- ✅ User can see project in list (displays name and description)
- ✅ User can delete project (with confirmation)
- ✅ Data comes from backend API (GET, POST, PUT, DELETE endpoints connected)
- ✅ Zustand store manages state
- ✅ Axios service handles API calls
- ✅ Loading state shown during data fetch
- ✅ Error state shown on failures
- ✅ Backend API tests pass