"use client";

import { useEffect, useState } from "react";
import { useCharacterStore } from "@/store/characterStore";
import { useVoiceStore } from "@/store/voiceStore";
import type { VoiceProvider } from "@/types/Voice";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function VoicesPage() {
  const { characters, error: charsError, fetchCharacters } = useCharacterStore();
  const {
    voices,
    loading,
    error,
    fetchVoices,
    createVoice,
    deleteVoice,
  } = useVoiceStore();

  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [provider, setProvider] = useState<VoiceProvider>("kokoro");
  const [showForm, setShowForm] = useState(false);
  const { show } = useAlert();

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  useEffect(() => {
    if (charsError) {
      show(charsError, "Failed to load characters", "error");
    }
  }, [charsError]);

  useEffect(() => {
    if (selectedCharacterId) {
      fetchVoices(selectedCharacterId);
    }
  }, [selectedCharacterId]);

  const handleCharacterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCharacterId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedCharacterId) return;
    try {
      await createVoice({ character_id: selectedCharacterId, voice_provider: provider });
      setShowForm(false);
      show("Success", "Voice generated successfully!", "success");
    } catch (err: any) {
      show("Error creating voice", err.message || "Failed to create voice", "error");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this voice?")) {
      try {
        await deleteVoice(id);
        if (selectedCharacterId) await fetchVoices(selectedCharacterId);
        show("Deleted", "Voice deleted successfully", "success");
      } catch (err: any) {
        show("Error deleting voice", err.message || "Failed to delete voice", "error");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Voices</h1>
          <p className="text-gray-600 dark:text-gray-400">Generate character voices using TTS</p>
        </header>

        {charsError && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {charsError}
          </div>
        )}
        {error && (
          <div className="mb-4 p-4 rounded bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Select Character
          </label>
          <select
            value={selectedCharacterId}
            onChange={handleCharacterChange}
            disabled={!characters.length}
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="">Choose a character...</option>
            {characters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {!characters.length && (
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              No characters found. Create a character first in the Characters page.
            </p>
          )}
        </div>

        {!selectedCharacterId && (
          <div className="mb-6 p-4 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
            Please select a character to generate voices
          </div>
        )}

        {showForm && selectedCharacterId && (
          <div className="mb-6 p-6 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Generate Voice
            </h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Voice Provider
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value as VoiceProvider)}
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="kokoro">Kokoro (Primary)</option>
                  <option value="piper">Piper (Fallback)</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreate} className="bg-primary-600 hover:bg-primary-700">
                  Generate Voice
                </Button>
                <Button
                  onClick={() => setShowForm(false)}
                  className="bg-gray-500 hover:bg-gray-600"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="mb-4 flex gap-2">
          <Button
            onClick={() => setShowForm(!showForm)}
            disabled={!selectedCharacterId}
            className="bg-primary-600 hover:bg-primary-700"
          >
            {showForm ? "Cancel" : "+ Generate Voice"}
          </Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && (
            <div className="col-span-full py-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading voices...</p>
            </div>
          )}
          {!loading && selectedCharacterId && voices.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No voices found for this character</p>
            </div>
          )}
          {voices.map((voice) => (
            <div key={voice.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {characters.find((c) => c.id === voice.character_id)?.name || "Unknown"}
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Provider: {voice.voice_provider}
              </p>
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                Status: {voice.status}
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(voice.id)}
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
