content = """\"use client\";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { usePipelineStore } from "@/store/pipelineStore";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export default function PipelinePage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const { episodes, loading: episodesLoading, error: episodesError } = useEpisodeStore();
  const {
    jobs,
    loading,
    fetchJobs,
    createJob,
    cancelJob,
  } = usePipelineStore();
  const { toast } = useToast();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (projectsError) toast({ title: projectsError, variant: "destructive" });
    if (episodesError) toast({ title: episodesError, variant: "destructive" });
  }, [projectsError, episodesError]);

  const handleCreateJob = async () => {
    if (!selectedEpisodeId) return;
    try {
      await createJob({ episode_id: selectedEpisodeId });
      setShowForm(false);
      await fetchJobs(selectedEpisodeId);
      toast({ title: "Success", description: "Pipeline job created!", variant: "success" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to create pipeline job", variant: "destructive" });
    }
  };

  const handleCancel = async (jobId: string) => {
    if (confirm("Cancel this pipeline job?")) {
      try {
        await cancelJob(jobId);
        toast({ title: "Cancelled", description: "Pipeline job cancelled", variant: "info" });
      } catch {
        toast({ title: "Error", description: "Failed to cancel", variant: "destructive" });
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

        {selectedEpisodeId && (
          <div className="mb-4">
            <Button onClick={() => { setShowForm(!showForm); }} className="bg-primary hover:bg-primary/90">
              {showForm ? "Cancel" : "+ New Pipeline Job"}
            </Button>
          </div>
        )}

        {showForm && selectedEpisodeId && (
          <div className="mb-4 p-4 rounded bg-white dark:bg-gray-800">
            <p className="text-sm text-gray-600">Creating pipeline: Script Analysis -> Scene Extraction -> Character Generation -> Background Generation -> Voice Generation -> Render Assembly</p>
            <div className="mt-4">
              <Button onClick={handleCreateJob} className="bg-primary hover:bg-primary/90">Start Pipeline</Button>
            </div>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full py-8 text-center"><p className="text-gray-500">Loading...</p></div>}
          {!loading && jobs.length === 0 && <div className="col-span-full py-8 text-center text-gray-500"><p>No pipeline jobs found</p></div>}
"""
with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/pipeline/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Pipeline page part 1 written')