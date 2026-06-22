import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';
import API from '../api/axios';
import { Link, useNavigate } from "react-router-dom";
import { useState } from 'react';
import { User, Mail, Lock, Loader2 } from 'lucide-react';


const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please input a valid email address structure.'),
  password: z.string().min(6, 'Passwords must run at minimum 6 characters length.'),
});

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      setApiError('');
      // await API.post('/auth/register', data);
      const exisitingUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
      const userExist = exisitingUsers.some(user => user.email === data.email);
      if (userExist) {
        setApiError('User/Email Already Registered');
        return;
      }
      const newUser = {
        id: crypto.randomUUID(),
        name: data.name,
        email: data.email,
        password: data.password
      }
      exisitingUsers.push(newUser);
      localStorage.setItem('mock_users', JSON.stringify(exisitingUsers));
      navigate('/login');
    }
    catch (err) {
      setApiError(err.response?.data?.message || 'Registration structural lifecycle event error.');
    }
  };

  return (
    <div className="min-screen h-screen flex items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3">
            POST /auth/register
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
          <p className="text-zinc-400 mt-2 text-sm">Provision a unique secure system operational workspace</p>
        </div>

        {apiError && (
          <div className="p-3 mb-4 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Display Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input type="text" {...register('name')} className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Alex Dev" />
            </div>
            {errors.name && <span className="text-xs text-red-400 mt-1 block">{errors.name.message}</span>}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input type="email" {...register('email')} className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors" placeholder="you@domain.com" />
            </div>
            {errors.email && <span className="text-xs text-red-400 mt-1 block">{errors.email.message}</span>}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input type="password" {...register('password')} className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors" placeholder="••••••••" />
            </div>
            {errors.password && <span className="text-xs text-red-400 mt-1 block">{errors.password.message}</span>}
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10">
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Register Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Already verified? <Link to="/login" className="text-indigo-400 hover:underline">Return to login</Link>
        </p>
      </div>
    </div>
  );

}
