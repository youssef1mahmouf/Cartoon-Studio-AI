"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function EpisodesPage() {
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const {
    episodes,
    loading,
    error,
    fetchEpisodes,
    createEpisode,
    deleteEpisode,
  } = useEpisodeStore();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [name, setName] = useState("");
  const [script, setScript] = useState("");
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
      fetchEpisodes(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedProjectId || !name) return;
    try {
      await createEpisode({ project_id: selectedProjectId, title: name, script });
      setShowForm(false);
      setName("");
      setScript("");
      show("Success", "Episode created successfully!", "success");
    } catch (err: any) {
      show("Error creating episode", err.message || "Failed to create episode", "error");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this episode?")) {
      try {
        await deleteEpisode(id);
        if (selectedProjectId) await fetchEpisodes(selectedProjectId);
        show("Deleted", "Episode deleted successfully", "success");
      } catch (err: any) {
        show("Error deleting episode", err.message || "Failed to delete episode", "error");
      }
    }
  };  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Episodes</h1>
          <p className="text-gray-600 dark:text-gray-400">Organize episodes within your projects</p>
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
            Please select a project to manage episodes
          </div>
        )}
        {showForm && selectedProjectId && (
          <div className="mb-6 p-6 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Create New Episode
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Episode Title
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter episode title"
                  required
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Script
                </label>
                <textarea
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  placeholder="Enter episode script..."
                  rows={3}
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreate} disabled={!name} className="bg-primary-600 hover:bg-primary-700">
                  Create Episode
                </Button>
                <Button
                 
                  onClick={() => { setShowForm(false); setName(""); setScript(""); }}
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
            {showForm ? "Cancel" : "+ New Episode"}
          </Button>
        </div>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading episodes...</p>
            </div>
          )}
          {!loading && selectedProjectId && episodes.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No episodes found for this project</p>
            </div>
          )}
          {episodes.map((episode) => (
            <div key={episode.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {episode.title}
              </h2>
              {episode.script && (
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {episode.script.substring(0, 80)}...
                </p>
              )}
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Status: {episode.status}
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(episode.id)}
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


