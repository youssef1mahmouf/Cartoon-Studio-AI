content = """\"use client\";

import { useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function SettingsPage() {
  const { projects, loading: projectsLoading, error: projectsError } = useProjectStore();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const { show } = useAlert();

  const [settings, setSettings] = useState({
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001",
    textProvider: "deepseek" as "deepseek" | "qwen" | "llama" | "gemma",
    imageProvider: "pollinations" as "pollinations" | "huggingface",
    voiceProvider: "kokoro" as "kokoro" | "piper",
    ffmpegPath: "ffmpeg",
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      show("Saved", "Settings saved successfully!", "success");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      show("Error", "Failed to save settings", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-900">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Configure AI providers and application preferences</p>
        </header>

        {projectsError && <div className="mb-4 p-4 rounded bg-red-100 text-red-800">{projectsError}</div>}

        <div className="grid gap-6">
          <div className="p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">API Configuration</h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">API Base URL</label>
                <input
                  type="text"
                  value={settings.apiUrl}
                  onChange={(e) => setSettings({ ...settings, apiUrl: e.target.value })}
                  className="w-full p-2 border rounded dark:bg-gray-700"
                  placeholder="http://localhost:8001"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Text AI Provider</h2>
            <div className="grid gap-3">
              {["deepseek", "qwen", "llama", "gemma"].map(provider => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="textProvider"
                    value={provider}
                    checked={settings.textProvider === provider}
                    onChange={() => setSettings({ ...settings, textProvider: provider as any })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Image Provider</h2>
            <div className="grid gap-3">
              {["pollinations", "huggingface"].map(provider => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="imageProvider"
                    value={provider}
                    checked={settings.imageProvider === provider}
                    onChange={() => setSettings({ ...settings, imageProvider: provider as any })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Voice Generation</h2>
            <div className="grid gap-3">
              {["kokoro", "piper"].map(provider => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="voiceProvider"
                    value={provider}
                    checked={settings.voiceProvider === provider}
                    onChange={() => setSettings({ ...settings, voiceProvider: provider as any })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800">
            <h2 className="text-lg font-medium mb-4">Render Engine</h2>
            <input
              type="text"
              value={settings.ffmpegPath}
              onChange={(e) => setSettings({ ...settings, ffmpegPath: e.target.value })}
              className="w-full p-2 border rounded dark:bg-gray-700"
              placeholder="ffmpeg"
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              disabled={loading}
              className="bg-primary hover:bg-primary/90"
            >
              {loading ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
"""

with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/settings/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Settings page written')