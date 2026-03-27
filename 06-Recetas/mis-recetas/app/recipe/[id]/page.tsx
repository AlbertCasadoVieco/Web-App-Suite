"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';

export default function RecipeDetail() {
  const params = useParams();
  const router = useRouter();
  const { recipes, favorites, toggleFavorite } = useAppContext();
  
  // Find recipe by ID
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const recipe = recipes.find(r => r.id === id);

  // Local state for checking off ingredients/steps
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());

  if (!recipe) {
    return (
      <main className="container pt-16 pb-16 text-center">
        <h1 className="display-lg mb-4">Recipe Not Found</h1>
        <p className="body-lg mb-8 text-meta">The culinary vision you are looking for does not exist.</p>
        <button onClick={() => router.push('/')} className="btn btn-primary">Return to Browse</button>
      </main>
    );
  }

  const isFavorite = favorites.includes(recipe.id);

  const toggleIngredient = (idx: number) => {
    const newSet = new Set(checkedIngredients);
    if (newSet.has(idx)) newSet.delete(idx);
    else newSet.add(idx);
    setCheckedIngredients(newSet);
  };

  const toggleStep = (idx: number) => {
    const newSet = new Set(checkedSteps);
    if (newSet.has(idx)) newSet.delete(idx);
    else newSet.add(idx);
    setCheckedSteps(newSet);
  };

  return (
    <main>
      {/* Hero Image Poster */}
      <div style={{
        width: '100%', height: '60vh', minHeight: '400px',
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2)), url(${recipe.imageUrl})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--spacing-16)', color: 'white'
      }}>
        <div className="container" style={{ width: '100%' }}>
          <div className="title-sm text-meta mb-4" style={{ letterSpacing: '0.1em', opacity: 0.8 }}>
            {recipe.category || 'MAIN DISH'} &nbsp; • &nbsp; BY {recipe.author.name.toUpperCase()}
          </div>
          <h1 className="display-lg mb-6" style={{ fontSize: '4.8rem', maxWidth: '80rem', lineHeight: '1.1' }}>
            {recipe.title}
          </h1>
          <div className="flex gap-8 items-center">
            <div className="flex flex-col">
              <span className="title-sm text-meta" style={{fontSize: '1rem', opacity: 0.6}}>PREP TIME</span>
              <span className="title-md">{recipe.prepTime}</span>
            </div>
            <div className="flex flex-col" style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: 'var(--spacing-8)' }}>
              <span className="title-sm text-meta" style={{fontSize: '1rem', opacity: 0.6}}>DIFFICULTY</span>
              <span className="title-md">{recipe.difficulty}</span>
            </div>
            <div className="flex flex-col" style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: 'var(--spacing-8)' }}>
              <span className="title-sm text-meta" style={{fontSize: '1rem', opacity: 0.6}}>SERVINGS</span>
              <span className="title-md">{recipe.servings}</span>
            </div>
            
            <button 
              className={`btn ${isFavorite ? 'btn-primary' : 'btn-ghost'} ml-auto flex items-center gap-3`} 
              style={{ background: isFavorite ? 'var(--primary)' : 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)', color: 'white' }}
              onClick={() => toggleFavorite(recipe.id)}
            >
              <span>{isFavorite ? '♥' : '♡'}</span> {isFavorite ? 'Saved to Favorites' : 'Save Recipe'}
            </button>
          </div>
        </div>
      </div>

      <div className="container flex gap-16 py-16" style={{ display: 'grid', gridTemplateColumns: 'minmax(30rem, 1fr) 2fr' }}>
        
        {/* Left Sidebar: Ingredients & Author */}
        <aside>
          <div className="card mb-8">
            <h3 className="title-md mb-6" style={{ fontSize: '2.4rem' }}>Ingredients</h3>
            <ul className="flex flex-col gap-4">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between items-center body-md" 
                    style={{ 
                      paddingBottom: 'var(--spacing-3)', 
                      borderBottom: '1px solid var(--outline-variant)',
                      cursor: 'pointer',
                      opacity: checkedIngredients.has(idx) ? 0.5 : 1,
                      textDecoration: checkedIngredients.has(idx) ? 'line-through' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onClick={() => toggleIngredient(idx)}>
                  <span>{ing.item}</span>
                  <span className="title-sm text-meta">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="section-low" style={{ padding: 'var(--spacing-6)', borderRadius: 'var(--radius-md)' }}>
            <h4 className="title-sm text-meta mb-4">THE CHEF</h4>
            <div className="flex items-center gap-4">
              <img src={recipe.author.avatar} alt="Author" style={{ width: '6rem', height: '6rem', borderRadius: '50%' }} />
              <div>
                <div className="title-md">{recipe.author.name}</div>
                <div className="body-sm text-meta mt-1">Recipe Master</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content: Description & Steps */}
        <article>
          <p className="body-lg mb-12" style={{ fontSize: '2rem', lineHeight: '1.6', fontStyle: 'italic', borderLeft: '4px solid var(--primary)', paddingLeft: 'var(--spacing-6)' }}>
            "{recipe.description}"
          </p>

          <h2 className="title-md mb-8" style={{ fontSize: '3.2rem' }}>Preparation Methods</h2>
          
          <div className="flex flex-col gap-8">
            {recipe.instructions.map((step, idx) => {
              const checked = checkedSteps.has(idx);
              return (
                <div key={idx} 
                     className="flex gap-6" 
                     style={{ 
                       cursor: 'pointer',
                       opacity: checked ? 0.6 : 1,
                       transition: 'all 0.2s ease'
                     }}
                     onClick={() => toggleStep(idx)}
                >
                  <div className="flex-shrink-0">
                    <div style={{
                      width: '4rem', height: '4rem', borderRadius: '50%',
                      background: checked ? 'var(--primary)' : 'var(--surface-container-high)',
                      color: checked ? 'white' : 'var(--on-surface)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.6rem', fontWeight: 'bold',
                      border: checked ? 'none' : '1px solid var(--outline)',
                      transition: 'all 0.2s ease'
                    }}>
                      {checked ? '✓' : idx + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="title-sm text-meta mb-2" style={{ 
                      textDecoration: checked ? 'line-through' : 'none' 
                    }}>STEP 0{idx + 1}</h4>
                    <p className="body-md" style={{ 
                      fontSize: '1.6rem', lineHeight: '1.6',
                      textDecoration: checked ? 'line-through' : 'none' 
                    }}>
                      {step}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {checkedSteps.size === recipe.instructions.length && (
            <div className="mt-12 p-8 text-center" style={{ background: 'var(--surface-container-low)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-container)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
              <h3 className="title-md mb-2">Bon Appétit!</h3>
              <p className="body-md text-meta">You've successfully completed this culinary vision.</p>
            </div>
          )}

          <hr style={{ border: 'none', borderTop: '1px solid var(--outline-variant)', margin: 'var(--spacing-16) 0' }} />

          {/* Comments Section */}
          <section>
            <h3 className="title-md mb-6" style={{ fontSize: '2.4rem' }}>Chef Notes & Comments (3)</h3>
            <div className="flex gap-4 mb-8">
              <input type="text" placeholder="Share your experience or ask a question..." className="w-full body-md" style={{ background: 'var(--surface-container-low)', border: '1px solid var(--outline-variant)' }} />
              <button className="btn btn-primary" style={{ flexShrink: 0 }}>Post Note</button>
            </div>
            
            <div className="flex flex-col gap-6">
              {[1, 2, 3].map(comment => (
                <div key={comment} className="flex gap-4 pb-6" style={{ borderBottom: '1px solid var(--outline-variant)' }}>
                  <img src={`https://i.pravatar.cc/150?img=${comment + 20}`} alt="User" style={{ width: '4rem', height: '4rem', borderRadius: '50%' }} />
                  <div>
                    <div className="flex gap-3 items-center mb-1">
                      <span className="title-sm">Home Cook {comment}</span>
                      <span className="text-meta body-sm">2 days ago</span>
                    </div>
                    <p className="body-sm text-meta">Phenomenal recipe! Tracking the time carefully here was the key. Will absolutely try again next weekend.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
