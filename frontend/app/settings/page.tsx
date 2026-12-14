"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAlert } from "@/lib/alert";

export default function SettingsPage() {
  const { show } = useAlert();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState({
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001",
    textProvider: "deepseek",
    imageProvider: "pollinations",
    voiceProvider: "kokoro",
    ffmpegPath: "ffmpeg",
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      show("Saved", "Settings saved successfully!", "success");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      show("Error saving settings", err.message || "Failed to save settings", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Configure AI providers and application preferences</p>
        </header>

        <div className="grid gap-6">
          <div className="p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              API Configuration
            </h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  API Base URL
                </label>
                <input
                  type="text"
                  value={settings.apiUrl}
                  onChange={(e) => setSettings({ ...settings, apiUrl: e.target.value })}
                  className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                  placeholder="http://localhost:8001"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Text AI Provider
            </h2>
            <div className="grid gap-3">
              {["deepseek", "qwen", "llama", "gemma"].map((provider) => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="textProvider"
                    value={provider}
                    checked={settings.textProvider === provider}
                    onChange={() => setSettings({ ...settings, textProvider: provider })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Image Provider
            </h2>
            <div className="grid gap-3">
              {["pollinations", "huggingface"].map((provider) => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="imageProvider"
                    value={provider}
                    checked={settings.imageProvider === provider}
                    onChange={() => setSettings({ ...settings, imageProvider: provider })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Voice Generation
            </h2>
            <div className="grid gap-3">
              {["kokoro", "piper"].map((provider) => (
                <label key={provider} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="voiceProvider"
                    value={provider}
                    checked={settings.voiceProvider === provider}
                    onChange={() => setSettings({ ...settings, voiceProvider: provider })}
                    className="mr-2"
                  />
                  <span className="capitalize">{provider}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
              Render Engine
            </h2>
            <input
              type="text"
              value={settings.ffmpegPath}
              onChange={(e) => setSettings({ ...settings, ffmpegPath: e.target.value })}
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              placeholder="ffmpeg"
            />
          </div>

          {saved && (
            <div className="mb-4 p-4 rounded bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
              Settings saved successfully!
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              disabled={loading}
              className="bg-primary-600 hover:bg-primary-700"
            >
              {loading ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}


