import { useForm } from "react-hook-form";
import { useGetProfile, useUpdateProfile, useUploadAvatar } from "../hooks/useProfile";
import { useAuthStore } from "../store/authStore"
import { Link, useNavigate } from "react-router-dom";
import { Camera, Save, ArrowLeft, Loader2, LogOut } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const { data: Profile, isLoading } = useGetProfile();
  const updateProfileMut = useUpdateProfile();
  const uploadAvatarMut = useUploadAvatar();
  
  const logoutSystem = useAuthStore((state) => state.logout);

  const { register, handleSubmit } = useForm({
    values: Profile
  });

  const onProfileSave = (data) => {
    updateProfileMut.mutate(data);
  }

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (file) uploadAvatarMut.mutate(file);
  }

  if (isLoading) return (
    <div className="h-screen w-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-500">
      <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl relative">

        {/* Navigation Escape Route Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Return Workspace Board</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center justify-center px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-green-400 bg-green-500/10 border border-green-500/20 rounded">
                GET /users/me
              </span>
              <h1 className="text-2xl font-extrabold text-white">Identity Hub Configuration</h1>
            </div>
            <p className="text-xs text-zinc-400">Edit core user profiles and upload photo assets</p>
          </div>

          <button
            onClick={() => { logoutSystem(); navigate('/login') }}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-xs font-bold text-red-400 rounded-xl transition-all self-start sm:self-center"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>AUTH Termination</span>
          </button>
        </div>

        {/* Profile Avatar Upload Pipeline Area */}
        <div className="flex items-center gap-6 mb-8 p-4 bg-zinc-950 rounded-2xl border border-zinc-850">
          <div className="relative group w-20 h-20 shrink-0">
            <img
              src={ Profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt="Avatar Profile"
              className="w-full h-full object-cover rounded-2xl border-2 border-zinc-800 group-hover:opacity-60 transition-opacity"
            />
            <label className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-5 h-5 text-white" />
              <input type="file" accept="image/*" onChange={onFileChange} className="hidden" />
            </label>
          </div>
          <div>
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded mb-1">
              POST /users/me/avatar
            </span>
            <h3 className="text-sm font-bold text-zinc-200">User Identification Image</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Click preview container window to change source file payload</p>
          </div>
        </div>

        {/* Profile Details Form Block */}
        <form onSubmit={handleSubmit(onProfileSave)} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Full Display Username</label>
              <input type="text" {...register('name')} className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-indigo-500 text-white" />
            </div>
            <div>
              <label className="block text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Registered Email Address</label>
              <input type="email" {...register('email')} disabled className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm opacity-50 text-zinc-400 cursor-not-allowed focus:outline-none" />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-800/60">
            <span className="font-mono text-[9px] text-amber-500 font-bold uppercase mr-auto bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
              PUT /users/me
            </span>
            <button
              type="submit"
              disabled={updateProfileMut.isPending}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-lg transition-all"
            >
              {updateProfileMut.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Full Profile
            </button>
          </div>
        </form>

      </div>
    </div>

  )

}