import { useForm } from "react-hook-form"
import { useAddTaskComment, useDeleteTaskComment } from "../hooks/useTask"
import { Send, Trash2, MessageSquare } from 'lucide-react';

export default function TaskComments({ taskId, comments = [] }) {

  const addCommnetMut = useAddTaskComment();
  const deleteCommentMut = useDeleteTaskComment(taskId);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    if (!data.text.trim()) return;
    addCommnetMut.mutate({ taskId, text: data.text }, {
      onSuccess: () => reset()
    })
  }

  return (

    <div className="border-t border-zinc-800/80 pt-6 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded">
          POST /tasks/:id/comments
        </span>
        <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Discussion Notes</h4>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-4">
        <input
          type="text"
          {...register('text', { required: true })}
          placeholder="Add a structural engineering update..."
          className="flex-1 px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-colors"
        />
        <button
          type="submit"
          disabled={addCommnetMut.isPending}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 rounded-xl transition-all text-white"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {comments.length === 0 ? (
          <div className="text-center py-4 text-zinc-600 text-xs flex flex-col items-center gap-1">
            <MessageSquare className="w-4 h-4 opacity-40" />
            <span>No logged pipeline updates available</span>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl flex items-start justify-between gap-3 group">
              <div className="flex-1">
                <p className="text-xs text-zinc-300 leading-relaxed">{comment.text}</p>
                <span className="text-[10px] text-zinc-500 font-mono mt-1 block">
                  {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString() : 'Just now'}
                </span>
              </div>
              <button
                onClick={() => deleteCommentMut.mutate(comment.id)}
                className="p-1 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-md hover:bg-red-500/10"
                title="DELETE /comments/:id"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          )))}
      </div>
    </div>
  )
}
