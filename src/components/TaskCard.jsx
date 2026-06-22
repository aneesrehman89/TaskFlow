import { useUpdateTaskStatus, useDeleteTask } from "../hooks/useTask";
import { Trash2, ArrowRight, Maximize2  } from 'lucide-react';

export default function TaskCard({ task, onInspectClick }) {

    const updateTaskStatusMut = useUpdateTaskStatus();
    const deleteTaskMut = useDeleteTask();

    const handleStatusShift = (e) => {
        updateTaskStatusMut.mutate({ id: task.id, status: e.target.value });
    };    

    return (
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl shadow-md hover:border-zinc-700 transition-all group flex flex-col gap-3">
            <div className="cursor-pointer flex-1" onClick={() => onInspectClick(task.id)}>
                <div className="flex justify-between items-start gap-2">
                    <h4 className="text-sm font-semibold text-zinc-100 tracking-tight leading-snug group-hover:text-indigo-400 transition-colors">
                        {task.title}
                    </h4>
                    <Maximize2 className="w-3 h-3 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
                </div>
                {task.description && <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{task.description}</p>}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800/60 mt-1">
                {/* Quick Route Modifier Pill Selector */}
                <div className="relative flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800 text-[11px] text-zinc-400 focus-within:border-indigo-500 transition-colors">
                    <span className="font-mono text-[9px] text-pink-500 font-bold uppercase">PATCH</span>
                    <select value={task.status} onChange={handleStatusShift} className="bg-transparent text-xs text-zinc-300 focus:outline-none cursor-pointer pr-1">
                        <option value="todo" className="bg-zinc-950">To Do</option>
                        <option value="in-progress" className="bg-zinc-950">In Progress</option>
                        <option value="done" className="bg-zinc-950">Done</option>
                    </select>
                </div>

                {/* Delete Trigger Badge Button */}
                <button onClick={() => deleteTaskMut.mutate(task.id)} className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all" title="Remove Task">
                    <Trash2 className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
}