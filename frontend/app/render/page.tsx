"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { useRenderStore } from "@/store/renderStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function RenderPage() {
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const { episodes, loading: episodesLoading, error: episodesError, fetchEpisodes } = useEpisodeStore();
  const {
    renders,
    loading,
    error,
    fetchRenders,
    createRender,
    deleteRender,
  } = useRenderStore();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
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
    if (episodesError) {
      show(episodesError, "Failed to load episodes", "error");
    }
  }, [episodesError]);

  useEffect(() => {
    if (selectedProjectId) {
      fetchRenders(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
    setSelectedEpisodeId("");
  };

  useEffect(() => {
    if (selectedProjectId) {
      fetchEpisodes(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleEpisodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedEpisodeId(e.target.value);
  };

  const handleCreateRender = async () => {
    if (!selectedEpisodeId) return;
    try {
      await createRender({ episode_id: selectedEpisodeId });
      if (selectedProjectId) await fetchRenders(selectedProjectId);
      show("Success", "Render job created successfully!", "success");
    } catch (err: any) {
      show("Error creating render", err.message || "Failed to create render job", "error");
    }
  };

  const handleDeleteRender = async (id: string) => {
    if (window.confirm("Delete this render job?")) {
      try {
        await deleteRender(id);
        if (selectedProjectId) await fetchRenders(selectedProjectId);
        show("Deleted", "Render job deleted successfully", "success");
      } catch (err: any) {
        show("Error deleting render", err.message || "Failed to delete render job", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Rendering</h1>
          <p className="text-gray-600 dark:text-gray-400">Render and export final episodes</p>
        </header>

        {projectsError && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {projectsError}
          </div>
        )}
        {episodesError && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {episodesError}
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
        </div>

        {!selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
            Please select a project to manage renders
          </div>
        )}

        {selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Episode
            </label>
            <select
              value={selectedEpisodeId}
              onChange={handleEpisodeChange}
              disabled={!episodes.length}
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="">Choose an episode...</option>
              {episodes.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedEpisodeId && (
          <div className="mb-4">
            <Button
              onClick={handleCreateRender}
              className="bg-primary-600 hover:bg-primary-700"
            >
              + Start Render
            </Button>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading renders...</p>
            </div>
          )}
          {!loading && renders.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No renders found</p>
            </div>
          )}
          {renders.map((render) => (
            <div key={render.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {episodes.find((ep) => ep.id === render.episode_id)?.title || "Unknown"}
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Status: {render.status}
              </p>
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleDeleteRender(render.id)}>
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

