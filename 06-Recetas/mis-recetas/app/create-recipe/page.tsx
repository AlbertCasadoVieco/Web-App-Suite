"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext, Recipe } from '@/lib/AppContext';

export default function CreateRecipe() {
  const router = useRouter();
  const { user, addRecipe } = useAppContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">('Beginner');
  const [servings, setServings] = useState('');
  
  const [ingredients, setIngredients] = useState([{ item: '', amount: '' }]);
  const [instructions, setInstructions] = useState(['']);

  if (!user) {
    return (
      <main className="container pt-16 text-center">
        <h1 className="display-lg mb-4">Access Denied</h1>
        <p className="body-lg mb-8 text-meta">You must be logged in to share a recipe.</p>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newRecipe: Recipe = {
      id: "r" + Math.random().toString(36).substr(2, 9),
      title,
      description,
      imageUrl: "https://images.unsplash.com/photo-1490818387583-1b057d5f8361?q=80&w=1200&auto=format&fit=crop", // placeholder
      prepTime: prepTime || "30 mins",
      difficulty,
      servings: parseInt(servings) || 4,
      ingredients: ingredients.filter(i => i.item),
      instructions: instructions.filter(i => i),
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar
      }
    };

    addRecipe(newRecipe);
    router.push('/dashboard');
  };

  return (
    <main className="container pb-8 mt-8" style={{ maxWidth: '80rem' }}>
      <h1 className="display-lg mb-8" style={{ fontSize: '4.8rem' }}>
        Share your <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg, var(--primary), var(--primary-container))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>culinary vision.</span>
      </h1>
      <p className="body-md text-meta mb-12">
        Transform your kitchen experiments into professional editorial stories.<br/>
        High-quality imagery and precise steps define the Mis Recetas experience.
      </p>

      <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-8)' }}>
          {/* Left Column: Title & Story */}
          <div className="flex flex-col gap-6">
            <div>
              <label className="title-sm text-meta mb-2 block" style={{ fontSize: '1rem', letterSpacing: '0.05em' }}>RECIPE TITLE</label>
              <input type="text" placeholder="e.g. Saffron Infused Wild Mushroom Risotto" value={title} onChange={e => setTitle(e.target.value)} required style={{ background: 'var(--surface-container-low)', padding: 'var(--spacing-4)' }} />
            </div>
            <div>
              <label className="title-sm text-meta mb-2 block" style={{ fontSize: '1rem', letterSpacing: '0.05em' }}>THE STORY (DESCRIPTION)</label>
              <textarea placeholder="Describe the aroma, the texture, and the inspiration behind this dish..." value={description} onChange={e => setDescription(e.target.value)} required style={{ background: 'var(--surface-container-low)', padding: 'var(--spacing-4)', minHeight: '16rem' }}></textarea>
            </div>
          </div>
          
          {/* Right Column: Hero Image Upload */}
          <div style={{ background: 'var(--surface-container-low)', border: '2px dashed var(--outline-variant)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--on-surface-variant)', minHeight: '26rem', cursor: 'pointer' }}>
            <span style={{ fontSize: '3.2rem', color: 'var(--primary)' }}>📷</span>
            <span className="title-sm mt-4">Upload Hero Image</span>
            <span className="body-sm text-meta mt-2">RECOMMENDED 1600x900PX</span>
          </div>
        </div>

        {/* Specs Row */}
        <div className="section-low flex gap-4" style={{ borderRadius: 'var(--radius-md)', padding: 'var(--spacing-4)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
          <div>
            <label className="text-meta title-sm mb-2 block" style={{ fontSize: '1rem' }}>PREPARATION TIME</label>
            <input type="text" placeholder="45 mins" className="w-full" value={prepTime} onChange={e => setPrepTime(e.target.value)} required />
          </div>
          <div>
            <label className="text-meta title-sm mb-2 block" style={{ fontSize: '1rem' }}>DIFFICULTY LEVEL</label>
            <select className="w-full" value={difficulty} onChange={e => setDifficulty(e.target.value as any)} style={{ padding: 'var(--spacing-3)', border: 'none', background: 'var(--surface-container-highest)', borderRadius: 'var(--radius-md)' }}>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className="text-meta title-sm mb-2 block" style={{ fontSize: '1rem' }}>SERVINGS</label>
            <input type="number" placeholder="4" className="w-full" value={servings} onChange={e => setServings(e.target.value)} required />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-12)' }}>
          {/* Ingredients */}
          <div>
            <h2 className="title-sm mb-2" style={{ fontSize: '2rem' }}>Ingredients</h2>
            <p className="text-meta body-md mb-6">List the elements of your masterpiece.</p>
            
            <div className="flex flex-col gap-4">
              {ingredients.map((ing, idx) => (
                 <div key={idx} className="flex gap-2 items-center">
                   <span style={{ width: '1.2rem', height: '1.2rem', background: 'var(--secondary-fixed)', borderRadius: '2px' }}></span>
                   <input type="text" placeholder="Ingredient name (e.g. Arborio Rice)" className="flex-1" value={ing.item} onChange={e => {
                     const newIng = [...ingredients];
                     newIng[idx].item = e.target.value;
                     setIngredients(newIng);
                   }} style={{ background: 'transparent', border: '1px solid var(--outline-variant)' }} />
                   
                   <input type="text" placeholder="Amount (e.g. 250g)" style={{ width: '10rem', background: 'transparent', border: '1px solid var(--outline-variant)' }} value={ing.amount} onChange={e => {
                     const newIng = [...ingredients];
                     newIng[idx].amount = e.target.value;
                     setIngredients(newIng);
                   }} />
                   <button type="button" onClick={() => setIngredients(ingredients.filter((_, i) => i !== idx))} className="btn btn-ghost" style={{ padding: '0 1rem', color: 'var(--on-surface-variant)' }}>🗑</button>
                 </div>
              ))}
            </div>
            <button type="button" onClick={() => setIngredients([...ingredients, { item: '', amount: '' }])} className="btn btn-ghost mt-4 title-sm" style={{ color: 'var(--primary)', padding: '0' }}>+ ADD INGREDIENT</button>
          </div>

          {/* Instructions */}
          <div>
            <h2 className="title-sm mb-2" style={{ fontSize: '2rem' }}>Instructions</h2>
            <p className="text-meta body-md mb-6">Guide others through the sensory process.</p>
            
            <div className="flex flex-col gap-4">
               {instructions.map((inst, idx) => (
                 <div key={idx} className="flex gap-4">
                   <span style={{ width: '2.4rem', height: '2.4rem', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontWeight: 'bold' }}>{idx + 1}</span>
                   <textarea placeholder="Start by sweating the finely chopped shallots in olive oil..." value={inst} onChange={e => {
                     const newInst = [...instructions];
                     newInst[idx] = e.target.value;
                     setInstructions(newInst);
                   }} style={{ background: 'var(--surface-container-low)', minHeight: '6rem' }}></textarea>
                   <button type="button" onClick={() => setInstructions(instructions.filter((_, i) => i !== idx))} className="btn btn-ghost" style={{ padding: '0 1rem', color: 'var(--on-surface-variant)' }}>🗑</button>
                 </div>
               ))}
            </div>
            <button type="button" onClick={() => setInstructions([...instructions, ''])} className="btn btn-ghost mt-4 title-sm" style={{ color: 'var(--primary)', padding: '0' }}>+ ADD STEP</button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 items-center justify-end mt-8 border-t pt-8" style={{ borderTop: '1px solid var(--outline-variant)' }}>
          <button type="button" onClick={() => router.push('/dashboard')} className="btn btn-ghost" style={{ color: 'var(--on-surface-variant)', marginRight: 'auto' }}>DISCARD CHANGES</button>
          <button type="button" className="btn" style={{ background: 'var(--surface-container-high)', color: 'var(--primary)' }}>Save as Draft</button>
          <button type="submit" className="btn btn-primary" style={{ padding: 'var(--spacing-3) var(--spacing-8)' }}>Publish Recipe</button>
        </div>
      </form>
    </main>
  );
}
