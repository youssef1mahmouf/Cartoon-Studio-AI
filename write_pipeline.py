content = """\"use client\";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { usePipelineStore } from "@/store/pipelineStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function PipelinePage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const { episodes, loading: episodesLoading, error: episodesError } = useEpisodeStore();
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
  const router = useRouter();
  const { show } = useAlert();

  useEffect(() => {
    if (projectsError) setError(projectsError);
    if (episodesError) setError(episodesError);
  }, [projectsError, episodesError]);

  const handleCreateJob = async () => {
    if (!selectedEpisodeId) return;
    try {
      await createJob({ episode_id: selectedEpisodeId });
      setShowForm(false);
      await fetchJobs(selectedEpisodeId);
      show("Success", "Pipeline job created!", "success");
    } catch (err) {
      show("Error", "Failed to create pipeline job", "error");
    }
  };

  const handleCancel = async (jobId) => {
    if (confirm("Cancel this pipeline job?")) {
      try {
        await cancelJob(jobId);
        show("Cancelled", "Pipeline job cancelled", "info");
      } catch {
        show("Error", "Failed to cancel", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Pipeline</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage the cartoon production pipeline</p>
        </header>

        {projectsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{projectsError}</div>}
        {episodesError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{episodesError}</div>}
        {error && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{error}</div>}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
          <label className="block text-sm font-medium mb-2">Select Project</label>
          <select value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)} className="w-full p-2 border rounded dark:bg-gray-700">
            <option value="">Choose a project...</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        {!selectedProjectId && <div className="mb-6 p-4 rounded bg-blue-100 text-blue-800">Please select a project</div>}

        {selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
            <label className="block text-sm font-medium mb-2">Select Episode</label>
            <select value={selectedEpisodeId} onChange={(e) => setSelectedEpisodeId(e.target.value)} className="w-full p-2 border rounded dark:bg-gray-700">
              <option value="">Choose an episode...</option>
              {episodes.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
            </select>
          </div>
        )}
"""

with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/pipeline/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Pipeline page part 1 written')