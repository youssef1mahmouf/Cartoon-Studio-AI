"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { useScriptStore } from "@/store/scriptStore";
import { useCharacterStore } from "@/store/characterStore";
import { useVoiceStore } from "@/store/voiceStore";
import { useBackgroundStore } from "@/store/backgroundStore";
import { useRenderStore } from "@/store/renderStore";
import { usePipelineStore } from "@/store/pipelineStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";
import type { CreateScriptInput } from "@/types/Script";

export default function ScriptStudioPage() {
  const {
    projects,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const {
    episodes,
    error: episodesError,
    fetchEpisodes,
  } = useEpisodeStore();
  const {
    scripts,
    loading: scriptsLoading,
    error: scriptsError,
    fetchScripts,
    createScript,
    analyzeScript,
  } = useScriptStore();
  const { show } = useAlert();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (projectsError) {
      show(projectsError, "Failed to load projects", "error");
    }
  }, [projectsError, show]);

  useEffect(() => {
    if (selectedProjectId) {
      fetchEpisodes(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
    setSelectedEpisodeId("");
  };

  const handleEpisodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedEpisodeId(e.target.value);
  };

  const handleLoadScripts = async () => {
    if (!selectedEpisodeId) return;
    try {
      await fetchScripts(selectedEpisodeId);
    } catch (err) {
      show(err instanceof Error ? err.message : String(err), "Failed to load scripts", "error");
    }
  };

  const handleCreateScript = async () => {
    if (!selectedEpisodeId || !newContent.trim()) return;
    try {
      await createScript({
        episode_id: selectedEpisodeId,
        content: newContent,
      } as CreateScriptInput);
      setNewContent("");
      setShowForm(false);
      show("Script created successfully", "Success", "info");
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      // Extract specific error from backend response
      if (errorMsg.includes("404")) {
        show("Episode not found. Please select a valid episode.", "Error", "error");
      } else if (errorMsg.includes("400")) {
        show("A script already exists for this episode. Use Edit instead.", "Error", "error");
      } else if (errorMsg.includes("422")) {
        show("Validation error: " + errorMsg, "Error", "error");
      } else {
        show("Failed to create script: " + errorMsg, "Error", "error");
      }
    }
  };

  const handleAnalyze = async () => {
    if (!selectedEpisodeId) return;
    try {
      await analyzeScript(selectedEpisodeId);
      show("Analysis started", "Analyze", "info");
    } catch (err) {
      show(err instanceof Error ? err.message : String(err), "Analysis failed", "error");
    }
  };

  const filteredScripts = scripts.filter(
    (s) => !selectedEpisodeId || s.episode_id === selectedEpisodeId
  );

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Script Studio</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage scripts for your cartoon episodes</p>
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

        {scriptsError && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {scriptsError}
          </div>
        )}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark-border-gray-700">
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

        {selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark-border-gray-700">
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

        {selectedProjectId && selectedEpisodeId && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end gap-4">
            <Button
              onClick={handleLoadScripts}
              disabled={scriptsLoading || !selectedEpisodeId}
              className="w-full sm:w-auto"
            >
              {scriptsLoading ? "Loading..." : "Load Scripts for Episode"}
            </Button>
            <Button
              onClick={() => setShowForm(true)}
              disabled={scriptsLoading || !selectedEpisodeId}
              variant="outline"
              className="w-full sm:w-auto"
            >
              Add New Script
            </Button>
          </div>
        )}

        {showForm && selectedEpisodeId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark-border-gray-700">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              New Script Content
            </label>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Enter script content..."
              rows={6}
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 mb-3"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleCreateScript}
                disabled={scriptsLoading || !newContent.trim()}
              >
                Create Script
              </Button>
              <Button onClick={() => setShowForm(false)} variant="outline">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {!scriptsLoading && selectedProjectId && selectedEpisodeId && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Scripts
            </h2>
            {filteredScripts.length === 0 ? (
              <div className="p-4 rounded bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-center">
                No scripts found for this episode. Click "Add New Script" to create one.
              </div>
            ) : (
              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredScripts.map((script) => (
                  <div
                    key={script.id}
                    className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark-border-gray-700"
                  >
                    <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      Script v{script.version}
                    </h2>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Episode: {episodes.find((ep) => ep.id === script.episode_id)?.title || "Unknown"}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      Status: {script.status}
                    </p>
                    <p className="mt-3 text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                      {script.content}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <Button
                        onClick={() => handleAnalyze()}
                        size="sm"
                        variant="outline"
                        className="flex-1"
                      >
                        Analyze
                      </Button>
                      <Button size="sm" className="flex-1">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
