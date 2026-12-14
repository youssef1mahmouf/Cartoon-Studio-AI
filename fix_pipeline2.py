content = """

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

          {jobs.map(job => (
            <div key={job.id} className="group bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Job #\{job.id.slice(0, 8)}</h2>
                <span className={"px-2 py-1 rounded text-xs " + (job.status === "completed" ? "bg-green-100 text-green-800" : job.status === "running" ? "bg-blue-100 text-blue-800" : job.status === "failed" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800")}>{job.status}</span>
              </div>
              <p className="text-sm text-gray-500">Episode: \{episodes.find(ep => ep.id === job.episode_id)?.title || "Unknown"}</p>
              <p className="text-xs text-gray-400 mt-1">Progress: \{job.progress}%</p>
              {job.current_step && <p className="text-xs text-gray-400">Current step: \{job.current_step}</p>}
              {job.steps && job.steps.map(step => (
                <div key={step.id} className="mt-2 text-xs flex items-center gap-2">
                  <span className={"px-1 py-0.5 rounded " + (step.status === "pending" ? "bg-gray-100 text-gray-600" : step.status === "running" ? "bg-blue-100 text-blue-600" : step.status === "completed" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600")}>{step.name}: {step.status}</span>
                </div>
              ))}
              <div className="mt-4 flex gap-2">
                <Button variant="destructive" size="sm" onClick={() => handleCancel(job.id)}>Cancel</Button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
"""
with open('d:/Linux-Transfer/Code/Cartoon Studio AI/frontend/app/pipeline/page.tsx', 'a', encoding='utf-8') as f:
    f.write(content)
print('Pipeline page complete')