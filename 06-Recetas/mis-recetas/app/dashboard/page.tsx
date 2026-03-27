"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';

export default function Dashboard() {
  const router = useRouter();
  const { user, recipes, deleteRecipe, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState<'drafts' | 'published'>('published');

  // If no user is logged in, redirect or show message
  if (!user) {
    return (
      <main className="container pt-16 text-center">
        <h1 className="display-lg mb-4">Access Denied</h1>
        <p className="body-lg mb-8 text-meta">Please log in to view your dashboard.</p>
        <Link href="/auth" className="btn btn-primary">Go to Login</Link>
      </main>
    );
  }

  const userRecipes = recipes.filter(r => r.author.id === user.id);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <main className="container pb-16 mt-8">
      {/* Profile Header */}
      <section className="flex items-center gap-8 mb-16 p-8 relative overflow-hidden" style={{ background: 'var(--surface-container-low)', borderRadius: 'var(--radius-lg)' }}>
        <img src={user.avatar} alt={user.name} style={{ width: '12rem', height: '12rem', borderRadius: '50%', border: '4px solid var(--surface)' }} />
        <div className="z-10">
          <h1 className="display-md mb-2">{user.name}</h1>
          <p className="body-md text-meta mb-4">{user.email}</p>
          <div className="flex gap-4">
            <span className="badge" style={{ background: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: 'var(--spacing-1) var(--spacing-3)', borderRadius: 'var(--radius-full)' }}>Recipe Master</span>
            <span className="badge" style={{ background: 'var(--secondary-container)', color: 'var(--on-secondary-container)', padding: 'var(--spacing-1) var(--spacing-3)', borderRadius: 'var(--radius-full)' }}>Top Contributor</span>
          </div>
        </div>

        {/* Edit Profile Button / Actions */}
        <div className="absolute top-8 right-8 flex gap-4">
          <button className="btn btn-ghost" onClick={handleLogout}>Log Out</button>
          <button className="btn" style={{ background: 'var(--surface-container-high)', color: 'var(--on-surface)' }}>Edit Profile</button>
        </div>
        
        {/* Background Accent */}
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '40rem', height: '40rem', background: 'radial-gradient(circle, var(--primary-container) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }}></div>
      </section>

      {/* Stats row */}
      <section className="flex gap-4 mb-16">
        <div className="card text-center flex-1 py-8">
          <div className="display-md mb-2 text-primary">{userRecipes.length}</div>
          <div className="title-sm text-meta">Recipes Published</div>
        </div>
        <div className="card text-center flex-1 py-8">
          <div className="display-md mb-2">1.2k</div>
          <div className="title-sm text-meta">Total Favorites</div>
        </div>
        <div className="card text-center flex-1 py-8">
          <div className="display-md mb-2">4.8</div>
          <div className="title-sm text-meta">Avg. Rating</div>
        </div>
      </section>

      {/* Content Management */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b pb-4" style={{ borderColor: 'var(--outline-variant)' }}>
          <div className="flex gap-8">
            <button 
              className={`title-md pb-4 ${activeTab === 'published' ? 'text-primary border-b-2' : 'text-meta'}`}
              style={{ borderBottomColor: activeTab === 'published' ? 'var(--primary)' : 'transparent' }}
              onClick={() => setActiveTab('published')}
            >
              Published ({userRecipes.length})
            </button>
            <button 
              className={`title-md pb-4 ${activeTab === 'drafts' ? 'text-primary border-b-2' : 'text-meta'}`}
              style={{ borderBottomColor: activeTab === 'drafts' ? 'var(--primary)' : 'transparent' }}
              onClick={() => setActiveTab('drafts')}
            >
              Drafts (0)
            </button>
          </div>
          <Link href="/create-recipe" className="btn btn-primary" style={{ padding: 'var(--spacing-3) var(--spacing-6)' }}>
            + Create New Recipe
          </Link>
        </div>

        {/* Recipe List */}
        <div className="flex flex-col gap-4">
          {activeTab === 'published' ? (
            userRecipes.length > 0 ? (
              userRecipes.map(recipe => (
                <div key={recipe.id} className="card p-4 flex gap-6 items-center hover-lift" style={{ transition: 'transform 0.2s ease', cursor: 'pointer' }} onClick={() => router.push(`/recipe/${recipe.id}`)}>
                  <div style={{ width: '12rem', height: '8rem', background: `url(${recipe.imageUrl}) center/cover no-repeat`, borderRadius: 'var(--radius-sm)' }}></div>
                  <div className="flex-1">
                    <h3 className="title-md mb-1">{recipe.title}</h3>
                    <p className="body-sm text-meta">Published: Today</p>
                  </div>
                  <div className="flex gap-8 px-8 items-center border-l" style={{ borderColor: 'var(--outline-variant)' }}>
                     <div className="text-center">
                       <span className="block title-sm">★ 4.9</span>
                       <span className="block body-sm text-meta">12 votes</span>
                     </div>
                     <div className="text-center">
                       <span className="block title-sm">❤️ 45</span>
                       <span className="block body-sm text-meta">saves</span>
                     </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn btn-ghost" style={{ padding: 'var(--spacing-2)' }} onClick={(e) => { e.stopPropagation(); /* edit action */ }}>✏️</button>
                    <button className="btn btn-ghost" style={{ padding: 'var(--spacing-2)' }} onClick={(e) => { e.stopPropagation(); deleteRecipe(recipe.id); }}>🗑️</button>
                  </div>
                </div>
              ))
            ) : (
                <div className="text-center py-12 text-meta">
                  <p className="mb-4">You have not published any recipes yet.</p>
                  <Link href="/create-recipe" className="btn btn-primary">Start Created!</Link>
                </div>
            )
          ) : (
             <div className="text-center py-12 text-meta">
                 No drafts found.
             </div>
          )}
        </div>
      </section>
    </main>
  );
}
