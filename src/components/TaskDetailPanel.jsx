import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useGetTaskDetails, useUpdateTaskFull } from '../hooks/useTask';
import TaskComments from "../components/TaskComments"
import { X, Save, Loader2 } from 'lucide-react';

export default function TaskDetailPanel({ taskId, onClose, isOpen }) {

  const { data: task, isLoading } = useGetTaskDetails(taskId);
  const updateFullMut = useUpdateTaskFull();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {}
  });

  useEffect(() => {
    if (task) reset(task);
  }, [task, reset]);

  if (!isOpen) return null;

  if (isLoading) return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-zinc-900 border-l border-zinc-800 h-full p-6 flex flex-col items-center justify-center text-zinc-500 gap-2 shadow-2xl">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
        <p className="text-xs">Fetching task architecture context...</p>
      </div>
    </div>
  );

  const onSave = (data) => {    
    updateFullMut.mutate({ id: taskId, taskData: data }, {
      onSuccess: () => onClose()
    });
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50 backdrop-blur-xs">
      {/* Backdrop closer click hook */}
      <div className="flex-1" onClick={onClose} />
      {/* Animated Sheet Container */}
      <div className="w-full max-w-lg bg-zinc-900 border-l border-zinc-800 h-full p-6 flex flex-col shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center justify-center px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-green-400 bg-green-500/10 border border-green-500/20 rounded max-w-max">
              GET /tasks/:id
            </span>
            <h3 className="text-lg font-bold text-white">Inspect Element Pipeline</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl text-zinc-400 hover:bg-zinc-800 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
            <p className="text-xs">Fetching task architecture context...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSave)} className="flex-1 flex flex-col">
            <div className="space-y-4 flex-1">
              <div>
                <label className="block text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Task Label Header</label>
                <input
                  type="text"
                  {...register('title', { required: true })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Description Context Specification</label>
                <textarea
                  rows={5}
                  {...register('description')}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-300 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
                />
              </div>

              {/* Bottom Panel Actions & Comment Stream Engine */}
              <div className="mt-auto">
                <div className="flex items-center gap-2 pt-4 border-t border-zinc-800/60">
                  <span className="font-mono text-[9px] text-amber-500 font-bold uppercase mr-auto bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">PUT /tasks/:id</span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updateFullMut.isPending}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-lg"
                  >
                    {updateFullMut.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    Save Full Edit
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
         <TaskComments taskId={taskId} comments={task?.comments || []} />
      </div>
     
    </div>
  )

}