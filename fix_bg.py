content = """\"use client\";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useBackgroundStore } from "@/store/backgroundStore";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export default function BackgroundsPage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const {
    backgrounds,
    loading,
    fetchBackgrounds,
    createBackground,
    deleteBackground,
  } = useBackgroundStore();
  const { toast } = useToast();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [success, setSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (projectsError) toast({ title: projectsError, variant: "destructive" });
  }, [projectsError]);

  useEffect(() => {
    if (selectedProjectId) fetchBackgrounds(selectedProjectId);
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedProjectId) return;
    try {
      await createBackground({ project_id: selectedProjectId, prompt });
      setSuccess(true);
      setPrompt("");
      await fetchBackgrounds(selectedProjectId);
      toast({ title: "Success", description: "Background created!" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to create background", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete background?")) {
      try {
        await deleteBackground(id);
        toast({ title: "Deleted", description: "Background deleted" });
        await fetchBackgrounds(selectedProjectId);
      } catch {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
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

        {projectsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{projectsError}</div>}
        {error && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{error}</div>}
        {success && <div className="mb-4 p-4 rounded bg-green-100 text-green-800">Created!</div>}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
          <label className="block text-sm font-medium mb-2">Select Project</label>
          <select value={selectedProjectId} onChange={handleProjectChange} className="w-full p-2 border rounded dark:bg-gray-700">
            <option value="">Choose a project...</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        {!selectedProjectId && <div className="mb-6 p-4 rounded bg-blue-100 text-blue-800">Please select a project</div>}

        {showForm && selectedProjectId && (
          <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Create New Background</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Prompt</label>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Background prompt..." rows={3} className="w-full p-2 border rounded dark:bg-gray-700" />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={!selectedProjectId || !prompt} className="bg-primary hover:bg-primary/90">Create Background</Button>
                <Button type="button" onClick={() => { setShowForm(false); setPrompt(""); }} className="bg-gray-500 hover:bg-gray-600">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="mb-4 flex gap-2">
          <Button onClick={() => setShowForm(!showForm)} disabled={!selectedProjectId}>{showForm ? "Cancel" : "+ New Background"}</Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full py-8 text-center"><p className="text-gray-500">Loading...</p></div>}
          {!loading && backgrounds.length === 0 && <div className="col-span-full py-8 text-center text-gray-500"><p>No backgrounds found</p></div>}

          {backgrounds.map(bg => (
            <div key={bg.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg">
              <h2 className="text-lg font-medium">{bg.prompt?.substring(0, 60)}...</h2>
              <p className="mt-2 text-xs text-gray-400">Status: {bg.status}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleDelete(bg.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
"""
with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/backgrounds/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Backgrounds page fixed')