content = """\"use client\";

import { useEffect, useState } from "react";
import { useCharacterStore } from "@/store/characterStore";
import { useVoiceStore } from "@/store/voiceStore";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export default function VoicesPage() {
  const { characters, loading: charsLoading, error: charsError } = useCharacterStore();
  const {
    voices,
    loading,
    fetchVoices,
    createVoice,
    deleteVoice,
  } = useVoiceStore();
  const { toast } = useToast();

  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [provider, setProvider] = useState("kokoro");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (charsError) toast({ title: charsError, variant: "destructive" });
  }, [charsError]);

  useEffect(() => {
    if (selectedCharacterId) fetchVoices(selectedCharacterId);
  }, [selectedCharacterId]);

  const handleCharacterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCharacterId(e.target.value);
  };

  const handleCreate = async () => {
    if (!selectedCharacterId) return;
    try {
      await createVoice({ character_id: selectedCharacterId, voice_provider: provider });
      setSuccess(true);
      await fetchVoices(selectedCharacterId);
      toast({ title: "Success", description: "Voice created!" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to create voice", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete voice?")) {
      try {
        await deleteVoice(id);
        toast({ title: "Deleted", description: "Voice deleted" });
        await fetchVoices(selectedCharacterId);
      } catch {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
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

        {charsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{charsError}</div>}
        {error && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{error}</div>}
        {success && <div className="mb-4 p-4 rounded bg-green-100 text-green-800">Created!</div>}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
          <label className="block text-sm font-medium mb-2">Select Character</label>
          <select value={selectedCharacterId} onChange={handleCharacterChange} className="w-full p-2 border rounded dark:bg-gray-700">
            <option value="">Choose a character...</option>
            {characters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        {!selectedCharacterId && <div className="mb-6 p-4 rounded bg-blue-100 text-blue-800">Please select a character</div>}

        <div className="mb-6 p-4 rounded bg-white dark:bg-gray-800">
          <label className="block text-sm font-medium mb-2">Voice Provider</label>
          <select value={provider} onChange={(e) => setProvider(e.target.value)} className="w-full p-2 border rounded dark:bg-gray-700">
            <option value="kokoro">Kokoro (Primary)</option>
            <option value="piper">Piper (Fallback)</option>
          </select>
        </div>

        <div className="mb-4 flex gap-2">
          <Button onClick={handleCreate} disabled={!selectedCharacterId} className="bg-primary hover:bg-primary/90">+ Generate Voice</Button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full py-8 text-center"><p className="text-gray-500">Loading...</p></div>}
          {!loading && voices.length === 0 && <div className="col-span-full py-8 text-center text-gray-500"><p>No voices found</p></div>}

          {voices.map(voice => (
            <div key={voice.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg">
              <h2 className="text-lg font-medium">{characters.find(c => c.id === voice.character_id)?.name || "Unknown"}</h2>
              <p className="mt-2 text-sm text-gray-500">{voice.voice_provider}</p>
              <p className="mt-1 text-xs text-gray-400">Status: {voice.status}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleDelete(voice.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
"""
with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/voices/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Voices page fixed')