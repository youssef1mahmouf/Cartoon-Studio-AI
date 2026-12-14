"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { usePipelineStore } from "@/store/pipelineStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function PipelinePage() {
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const { episodes, loading: episodesLoading, error: episodesError, fetchEpisodes } = useEpisodeStore();
  const {
    jobs,
    loading,
    error,
    fetchJobs,
    createJob,
    cancelJob,
  } = usePipelineStore();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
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
    if (episodesError) {
      show(episodesError, "Failed to load episodes", "error");
    }
  }, [episodesError]);

  useEffect(() => {
    if (selectedEpisodeId) {
      fetchJobs(selectedEpisodeId);
    }
  }, [selectedEpisodeId]);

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

  const handleCreateJob = async () => {
    if (!selectedEpisodeId) return;
    try {
      await createJob({ episode_id: selectedEpisodeId });
      setShowForm(false);
      await fetchJobs(selectedEpisodeId);
      show("Success", "Pipeline job created successfully!", "success");
    } catch (err: any) {
      show("Error creating pipeline job", err.message || "Failed to create pipeline job", "error");
    }
  };

  const handleCancelJob = async (jobId: string) => {
    if (window.confirm("Cancel this pipeline job?")) {
      try {
        await cancelJob(jobId);
        if (selectedEpisodeId) await fetchJobs(selectedEpisodeId);
        show("Cancelled", "Pipeline job cancelled", "success");
      } catch (err: any) {
        show("Error cancelling job", err.message || "Failed to cancel job", "error");
      }
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "running": return "bg-blue-100 text-blue-800";
      case "failed": return "bg-red-100 text-red-800";
      default: return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Pipeline</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage the cartoon production pipeline</p>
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
            Please select a project to manage pipeline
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
              onClick={() => { setShowForm(!showForm); }}
              className="bg-primary-600 hover:bg-primary-700"
            >
              {showForm ? "Cancel" : "+ New Pipeline Job"}
            </Button>
          </div>
        )}

        {showForm && selectedEpisodeId && (
          <div className="mb-4 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Pipeline: Script Analysis → Scene Extraction → Character Generation → Background Generation → Voice Generation → Render Assembly
            </p>
            <div className="flex gap-2">
              <Button onClick={handleCreateJob} className="bg-primary-600 hover:bg-primary-700">
                Start Pipeline
              </Button>
            </div>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading pipeline jobs...</p>
            </div>
          )}
          {!loading && jobs.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No pipeline jobs found</p>
            </div>
          )}
          {jobs.map((job) => (
            <div key={job.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  Job #{job.id.slice(0, 8)}
                </h2>
                <span className={`px-2 py-1 rounded text-xs ${statusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Episode: {episodes.find((ep) => ep.id === job.episode_id)?.title || "Unknown"}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Progress: {job.progress}%
              </p>
              {job.current_step && (
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Current step: {job.current_step}
                </p>
              )}
              {job.steps && job.steps.map((step) => (
                <div key={step.id} className="mt-2 text-xs flex items-center gap-2">
                  <span className={`px-1 py-0.5 rounded ${statusColor(step.status)}`}>
                    {step.name}: {step.status}
                  </span>
                </div>
              ))}
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleCancelJob(job.id)}>
                  Cancel
                </Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

