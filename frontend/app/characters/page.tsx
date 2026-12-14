"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useCharacterStore } from "@/store/characterStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function CharactersPage() {
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    fetchProjects,
  } = useProjectStore();
  const {
    characters,
    loading,
    error,
    fetchCharacters,
    createCharacter,
    deleteCharacter,
  } = useCharacterStore();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [name, setName] = useState("");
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
      fetchCharacters(selectedProjectId);
    }
  }, [selectedProjectId]);

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProjectId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedProjectId || !name) return;
    try {
      await createCharacter({ project_id: selectedProjectId, name, prompt });
      setShowForm(false);
      setName("");
      setPrompt("");
      show("Success", "Character created successfully!", "success");
    } catch (err: any) {
      show("Error creating character", err.message || "Failed to create character", "error");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this character?")) {
      try {
        await deleteCharacter(id);
        if (selectedProjectId) await fetchCharacters(selectedProjectId);
        show("Deleted", "Character deleted successfully", "success");
      } catch (err: any) {
        show("Error deleting character", err.message || "Failed to delete character", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Characters</h1>
          <p className="text-gray-600 dark:text-gray-400">Identify and catalog characters from scripts</p>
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
            Please select a project to manage characters
          </div>
        )}

        {showForm && selectedProjectId && (
          <div className="mb-6 p-6 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Create New Character
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Character Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter character name"
                  required
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Prompt / Description
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the character..."
                  rows={3}
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreate} disabled={!name} className="bg-primary-600 hover:bg-primary-700">
                  Create Character
                </Button>
                <Button
                 
                  onClick={() => { setShowForm(false); setName(""); setPrompt(""); }}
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
            {showForm ? "Cancel" : "+ New Character"}
          </Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading characters...</p>
            </div>
          )}
          {!loading && selectedProjectId && characters.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No characters found for this project</p>
            </div>
          )}
          {characters.map((c) => (
            <div key={c.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {c.name}
              </h2>
              {c.prompt && (
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {c.prompt.substring(0, 80)}...
                </p>
              )}
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Status: {c.status}
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(c.id)}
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



