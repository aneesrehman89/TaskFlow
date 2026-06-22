import { useForm } from "react-hook-form";
import { useCreateTasks } from "../hooks/useTask";
import { X, Plus, Loader2 } from 'lucide-react';

export default function CreateTaskModal({ isOpen, onClose }) {

    const createTaskMut = useCreateTasks();

    const { register, reset, handleSubmit, formState: { errors } } = useForm();

    if (!isOpen) return null;

    const onSubmit = (data) => {
        createTaskMut.mutate({ ...data, status: 'todo' }, {
            onSuccess: () => {
                reset();
                onClose();
            }
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 relative">
                <button onClick={onClose} className="absolute right-4 top-4 p-1.5 rounded-xl text-zinc-400 hover:bg-zinc-800 transition-colors">
                    <X className="w-4 h-4" />
                </button>

                <div className="mb-5">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-md mb-2">
                        POST /tasks
                    </span>
                    <h3 className="text-xl font-bold text-white">Create New Task</h3>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Task Title</label>
                        <input type="text" {...register('title', { required: 'Title is required field' })}
                            className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 focus:outline-none focus:border-indigo-500" placeholder="e.g., Wireframe Auth Engine" />
                        {errors.title && <span className="text-xs text-red-400 mt-1 block">{errors.title.message}</span>}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Description (Optional)</label>
                        <textarea {...register('description')} rows={3} className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none" placeholder="Provide extra implementation details..." />
                    </div>

                    <button type="submit" disabled={createTaskMut.isPending} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-lg">
                        {
                            createTaskMut.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                                <>
                                    <Plus className="w-4 h-4" /> Create Task
                                </>
                            )
                        }
                    </button>
                </form>
            </div>
        </div>

    );
}