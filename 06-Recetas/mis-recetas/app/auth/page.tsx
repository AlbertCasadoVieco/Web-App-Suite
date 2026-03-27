"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';

export default function AuthPage() {
  const router = useRouter();
  const { login } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    // Simulate auth action
    login(email);
    router.push('/dashboard');
  };

  return (
    <main className="container pb-8 mt-12 flex items-center justify-center flex-col" style={{ minHeight: '60vh' }}>
      <div className="card p-8 flex flex-col items-center" style={{ width: '100%', maxWidth: '48rem', padding: 'var(--spacing-12) var(--spacing-8)' }}>
        <h1 className="display-lg mb-4 text-center" style={{ fontSize: '3.6rem' }}>
          {isLogin ? 'Welcome Back to' : 'Join'} <br/>
          <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg, var(--primary), var(--primary-container))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Sensory Cooking</span>
        </h1>
        
        <p className="body-md text-meta mb-8 text-center">
          {isLogin ? 'Sign in to see your culinary journey.' : 'Join Mis Recetas to save your favorites, share your culinary vision, and connect with other chefs.'}
        </p>
        
        <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
          {!isLogin && (
             <div>
               <label className="title-sm text-meta mb-2 block" style={{ fontSize: '1rem', letterSpacing: '0.05em' }}>FULL NAME</label>
               <input type="text" placeholder="Chef Name" required />
             </div>
          )}
          
          <div>
            <label className="title-sm text-meta mb-2 block" style={{ fontSize: '1rem', letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
            <input 
              type="email" 
              placeholder="chef@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="title-sm text-meta mb-2 block" style={{ fontSize: '1rem', letterSpacing: '0.05em' }}>PASSWORD</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-full mt-4" style={{ padding: 'var(--spacing-3)' }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        
        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-meta body-sm">{isLogin ? "Don't have an account?" : "Already have an account?"}</p>
          <button className="btn btn-ghost" style={{ padding: '0' }} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Create an Account' : 'Sign In instead'}
          </button>
        </div>
      </div>
    </main>
  );
}
