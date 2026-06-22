import { useState } from "react";
import { useGetTasks } from "../hooks/useTask";
import Navbar from '../components/Navbar';
import CreateTaskModal from "../components/CreateTaskModal";
import TaskCard from "../components/TaskCard";
import TaskDetailPanel from "../components/TaskDetailPanel";
import { Plus, Server, CheckCircle2, CircleDot, Activity } from 'lucide-react';


export default function Dashboard() {

  const [modalOpen, setModalOpen] = useState(false);
  const { data: tasks = [], isLoading, isError } = useGetTasks();
  const [activeTaskInspect, setActiveTaskInspect] = useState(null);

  const columns =  [
    { id: 'todo', title: 'To Do', icon: <CircleDot className="w-4 h-4 text-zinc-400" />, accent: 'border-t-zinc-500' },
    { id: 'in-progress', title: 'In Progress', icon: <Activity className="w-4 h-4 text-amber-500" />, accent: 'border-t-amber-500' },
    { id: 'done', title: 'Done', icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />, accent: 'border-t-emerald-500' }
  ]

  return (

    <div className="w-screen h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <Navbar />

      <main className="flex-1 p-8 overflow-hidden flex gap-6">
        <div className="flex items-center justify-between shrink-0">
          <div className="mr-12">
            <div className="flex flex-col items-center gap-2 mb-1">
              <span className="inline-flex items-center justify-center px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-green-400 bg-green-500/10 border border-green-500/20 rounded">
                GET /tasks
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-white">Kanban Workspace</h1>

              <p className="text-xs text-zinc-400">Core operational pipeline state visualization</p>

              <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 my-4 bg-zinc-900 hover:bg-zinc-800 text-sm font-semibold border border-zinc-800 rounded-xl transition-all shadow-md group">
                <Plus className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span>Create New Task</span>
              </button>
            </div>
          </div>
        </div>
        {/* Content Area Rendering States */}
        <>
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-zinc-500">
              <Server className="w-8 h-8 animate-pulse text-zinc-600" />
              <p className="text-sm font-medium animate-pulse">Syncing application cache layout data streams...</p>
            </div>
          ) : isError ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl max-w-sm text-center">
                <p className="text-sm text-red-400 font-medium">Pipeline Error Engine Connection Interrupted</p>
                <p className="text-xs text-red-500/70 mt-1">Verify backend runtime state and token lifecycles.</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden min-h-0">
              {columns.map((col) => {
                const colTasks = tasks.filter(t => t.status === col.id);
                return (
                  <div key={col.id} className={`bg-zinc-900/40 border border-zinc-900 rounded-2xl flex flex-col border-t-2 ${col.accent} overflow-hidden max-h-full`}>

                    {/* Column Header Metadata Layout */}
                    <div className="p-4 flex items-center justify-between border-b border-zinc-900 bg-zinc-900/20 shrink-0">
                      <div className="flex items-center gap-2">
                        {col.icon}
                        <span className="text-sm font-bold text-zinc-200">{col.title}</span>
                      </div>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-md">
                        {colTasks.length}
                      </span>
                    </div>

                    {/* Column Cards Container Area */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3">
                      {colTasks.length === 0 ? (
                        <div className="h-24 border border-dashed border-zinc-800/60 rounded-xl flex items-center justify-center text-xs text-zinc-600 font-medium">
                          Empty column pipeline
                        </div>
                      ) : (
                        colTasks.map(task => <TaskCard key={task.id} task={task} onInspectClick={(id) => setActiveTaskInspect(id)} />)
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </>

      </main>
      <CreateTaskModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <TaskDetailPanel taskId={activeTaskInspect} isOpen={!!activeTaskInspect} onClose={() => setActiveTaskInspect(null)} />
    </div>
  )
}


