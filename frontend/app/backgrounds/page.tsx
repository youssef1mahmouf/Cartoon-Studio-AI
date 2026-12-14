"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useBackgroundStore } from "@/store/backgroundStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function BackgroundsPage() {
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const {
    backgrounds,
    loading,
    error,
    fetchBackgrounds,
    createBackground,
    deleteBackground,
  } = useBackgroundStore();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [showForm, setShowForm] = useState(false);
  const { show } = useAlert();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (projectsError) {
      show(projectsError, "Failed to load projects", "error");
    }
  }, [projectsError]);

  useEffect(() => {
    if (selectedProjectId) {
      fetchBackgrounds(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedProjectId || !prompt) return;
    try {
      await createBackground({ project_id: selectedProjectId, prompt });
      setShowForm(false);
      setPrompt("");
      show("Success", "Background created successfully!", "success");
    } catch (err: any) {
      show("Error creating background", err.message || "Failed to create background", "error");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this background?")) {
      try {
        await deleteBackground(id);
        if (selectedProjectId) await fetchBackgrounds(selectedProjectId);
        show("Deleted", "Background deleted successfully", "success");
      } catch (err: any) {
        show("Error deleting background", err.message || "Failed to delete background", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Backgrounds</h1>
          <p className="text-gray-600 dark:text-gray-400">Generate and manage background images</p>
        </header>

        {projectsError && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {projectsError}
          </div>
        )}
        {error && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Select Project
          </label>
          <select
            value={selectedProjectId}
            onChange={handleProjectChange}
            disabled={!projects.length}
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="">Choose a project...</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {!projects.length && (
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              No projects found. Create a project first in the Projects page.
            </p>
          )}
        </div>

        {!selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
            Please select a project to manage backgrounds
          </div>
        )}

        {showForm && selectedProjectId && (
          <div className="mb-6 p-6 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Create New Background
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Background Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the background..."
                  rows={3}
                  required
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreate} disabled={!prompt} className="bg-primary-600 hover:bg-primary-700">
                  Create Background
                </Button>
                <Button
                 
                  onClick={() => { setShowForm(false); setPrompt(""); }}
                  className="bg-gray-500 hover:bg-gray-600"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        <div className="mb-4 flex gap-2">
          <Button
            onClick={() => setShowForm(!showForm)}
            disabled={!selectedProjectId}
            className="bg-primary-600 hover:bg-primary-700"
          >
            {showForm ? "Cancel" : "+ New Background"}
          </Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading backgrounds...</p>
            </div>
          )}
          {!loading && selectedProjectId && backgrounds.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No backgrounds found for this project</p>
            </div>
          )}
          {backgrounds.map((bg) => (
            <div key={bg.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {bg.prompt?.substring(0, 60)}...
              </h2>
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Status: {bg.status}
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(bg.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}


