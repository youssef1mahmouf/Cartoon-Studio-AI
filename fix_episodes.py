content = '''"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "@/store/projectStore";
import { useEpisodeStore } from "@/store/episodeStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function EpisodesPage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const {
    episodes,
    loading,
    fetchEpisodes,
    createEpisode,
    deleteEpisode,
  } = useEpisodeStore();
  const { show } = useAlert();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [name, setName] = useState("");
  const [script, setScript] = useState("");
  const [success, setSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (projectsError) show(projectsError, "Failed to load projects", "error");
  }, [projectsError]);

  useEffect(() => {
    if (selectedProjectId) fetchEpisodes(selectedProjectId);
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedProjectId) return;
    try {
      await createEpisode({ project_id: selectedProjectId, title: name, script });
      setSuccess(true);
      setName("");
      setScript("");
      await fetchEpisodes(selectedProjectId);
      show("Success", "Episode created!");
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      show("Error", err.message || "Failed to create episode");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete episode?")) {
      try {
        await deleteEpisode(id);
        show("Deleted");
        await fetchEpisodes(selectedProjectId);
      } catch {
        show("Error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Episodes</h1>
          <p className="text-gray-600 dark:text-gray-400">Organize episodes within your projects</p>
        </header>

        {projectsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{projectsError}</div>}
        {error && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{error}</div>}
        {success && <div className="mb-4 p-4 rounded bg-green-100 text-green-800">Created!</div>}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
          <label className="block text-sm font-medium mb-2">Select Project</label>
          <select value={selectedProjectId} onChange={handleProjectChange} className="w-full p-2 border rounded dark:bg-gray-700">
            <option value="">Choose a project...</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>}
          </select>
        </div>

        {!selectedProjectId && <div className="mb-6 p-4 rounded bg-blue-100 text-blue-800">Please select a project</div>}

        {showForm && selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Create New Episode</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Episode title" required className="w-full p-2 border rounded dark:bg-gray-700" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Script</label>
                <textarea value={script} onChange={(e) => setScript(e.target.value)} placeholder="Episode script..." rows={3} className="w-full p-2 border rounded dark:bg-gray-700" />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={!selectedProjectId || !name} className="bg-primary hover:bg-primary/90">Create Episode</Button>
                <Button type="button" onClick={() => { setShowForm(false); setName(""); setScript(""); }} className="bg-gray-500 hover:bg-gray-600">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="mb-4 flex gap-2">
          <Button onClick={() => setShowForm(!showForm)} disabled={!selectedProjectId}>{showForm ? "Cancel" : "+ New Episode"}</Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full py-8 text-center"><p className="text-gray-500">Loading...</p></div>}
          {!loading && episodes.length === 0 && <div className="col-span-full py-8 text-center text-gray-500"><p>No episodes found for this project</p></div>}

          {episodes.map(episode => (
            <div key={episode.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg">
              <h2 className="text-lg font-medium">{episode.title}</h2>
              <p className="mt-2 text-sm text-gray-500">{episode.script?.substring(0, 80)}...</p>
              <p className="mt-1 text-xs text-gray-400">Status: {episode.status}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleDelete(episode.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
'''

with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/episodes/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Episodes page fixed')
'''