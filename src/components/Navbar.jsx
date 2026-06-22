import { useAuthStore } from "../store/authStore";
import { LogOut, Layers, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {

    const { logout } = useAuthStore();
    const user = useAuthStore((state) => state.user);
    console.log("user", user);


    return (
        <nav className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur px-8 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                    <Layers className="w-5 h-5 text-white" />
                </div>
                <div>
                    <span className="text-sm font-bold text-white tracking-tight">TaskFlow</span>
                    <span className="text-[10px] text-zinc-500 block -mt-1 font-mono tracking-wider">FRONTEND.CORE</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Link
                    to="/profile"
                    className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 bg-zinc-900/90 hover:bg-zinc-800/90 rounded-full border border-zinc-800 transition-all duration-200 shadow-md group"
                >
                    {user?.avatarUrl ? (
                        <img
                            src={user.avatarUrl}
                            alt={user?.name || 'User Profile'}
                            className="w-6 h-6 rounded-full object-cover object-center ring-2 ring-zinc-800/50 group-hover:ring-indigo-500/40 transition-all shrink-0 shadow-sm"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    ) : (
                        <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700/30 shrink-0">
                            <User className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                    )}

                    <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors tracking-wide">
                        {user?.name || 'Anees Rehman'}
                    </span>
                </Link>

                <button onClick={logout} className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all" title="Terminate Session">
                    <LogOut className="w-4 h-4" />
                </button>
            </div>
        </nav>
    );


}