content = """\"use client\";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { useRenderStore } from "@/store/renderStore";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export default function RenderPage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const { episodes, loading: episodesLoading, error: episodesError } = useEpisodeStore();
  const {
    renders,
    loading,
    fetchRenders,
    createRender,
    deleteRender,
  } = useRenderStore();
  const { toast } = useToast();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (projectsError) toast({ title: projectsError, variant: "destructive" });
    if (episodesError) toast({ title: episodesError, variant: "destructive" });
  }, [projectsError, episodesError]);

  useEffect(() => {
    if (selectedProjectId) fetchRenders(selectedProjectId);
  }, [selectedProjectId]);

  const handleCreate = async () => {
    if (!selectedEpisodeId) return;
    try {
      await createRender({ episode_id: selectedEpisodeId });
      setSuccess(true);
      await fetchRenders(selectedProjectId);
      toast({ title: "Success", description: "Render job created!", variant: "success" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to create render job", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete render job?")) {
      try {
        await deleteRender(id);
        toast({ title: "Deleted", description: "Render job deleted" });
        await fetchRenders(selectedProjectId);
      } catch {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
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

        {projectsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{projectsError}</div>}
        {episodesError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{episodesError}</div>}
        {error && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{error}</div>}
        {success && <div className="mb-4 p-4 rounded bg-green-100 text-green-800">Render job created!</div>}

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
            <Button onClick={handleCreate} className="bg-primary hover:bg-primary/90">+ Start Render</Button>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full py-8 text-center"><p className="text-gray-500">Loading...</p></div>}
          {!loading && renders.length === 0 && <div className="col-span-full py-8 text-center text-gray-500"><p>No renders found</p></div>}

          {renders.map(render => (
            <div key={render.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg">
              <h2 className="text-lg font-medium">{episodes.find(ep => ep.id === render.episode_id)?.title || "Unknown"}</h2>
              <p className="mt-2 text-sm text-gray-500">Status: {render.status}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleDelete(render.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
"""
with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/render/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Render page fixed')