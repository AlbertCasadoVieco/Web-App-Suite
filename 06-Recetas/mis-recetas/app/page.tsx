"use client";

import Link from "next/link";
import { useAppContext } from "@/lib/AppContext";

export default function Home() {
  const { recipes, favorites, toggleFavorite } = useAppContext();

  return (
    <main>
      {/* Hero Section */}
      <section className="container text-center pt-16 pb-16" style={{ marginTop: 'var(--spacing-16)' }}>
        <h1 className="display-lg mb-4" style={{ color: 'var(--on-surface)' }}>
          Discover the Art of <br />
          <span style={{ 
            fontStyle: 'italic',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-container))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Sensory Cooking.
          </span>
        </h1>
        <p className="body-lg text-meta mx-auto mb-8" style={{ maxWidth: '600px' }}>
          Explore an editorial collection of chef-driven recipes designed to awaken your senses and transform your kitchen into a haven of culinary excellence.
        </p>

        {/* Search & Filter */}
        <div className="flex flex-col gap-6 items-center mx-auto" style={{ maxWidth: '640px' }}>
          <div className="flex w-full overflow-hidden" style={{ borderRadius: 'var(--radius-full)', background: 'var(--surface-container)', border: '1px solid var(--outline)' }}>
            <span className="flex items-center pl-6 text-meta">🔍</span>
            <input 
              type="text" 
              placeholder="Search by ingredient, dish, or mood..." 
              className="w-full"
              style={{ border: 'none', background: 'transparent', padding: 'var(--spacing-4) var(--spacing-4)'}}
            />
            <button className="btn btn-primary" style={{ borderRadius: 'var(--radius-full)', margin: 'var(--spacing-1)' }}>
              Search
            </button>
          </div>
          
          <div className="flex gap-2 flex-wrap justify-center">
            <span className="tag body-sm">Breakfast</span>
            <span className="tag body-sm">Lunch</span>
            <span className="tag body-sm">Dinner</span>
            <span className="tag body-sm">Dessert</span>
            <span className="tag body-sm">Beginner</span>
            <span className="tag body-sm">Advanced</span>
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="container pb-16">
        <div className="title-md mb-8 pb-4" style={{ borderBottom: '1px solid var(--outline-variant)' }}>
          Latest Culinary Visions
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(32rem, 1fr))', 
          gap: 'var(--spacing-8)' 
        }}>
          {recipes.length > 0 ? recipes.map((recipe) => (
            <div key={recipe.id} className="card overflow-hidden" style={{ position: 'relative', display: 'flex', flexDirection: 'column', padding: '0', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                 onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)' }}
                 onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(recipe.id); }}
                style={{
                  position: 'absolute', top: '1rem', right: '1rem', zIndex: 10,
                  background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)',
                  border: 'none', borderRadius: '50%', width: '3.6rem', height: '3.6rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: '1.8rem', color: favorites.includes(recipe.id) ? 'var(--primary)' : 'var(--on-surface-variant)',
                  transition: 'all 0.2s ease'
                }}
              >
                {favorites.includes(recipe.id) ? '♥' : '♡'}
              </button>
              
              <Link href={`/recipe/${recipe.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', height: '100%', color: 'inherit' }}>
                <div style={{ width: '100%', height: '24rem', background: `url(${recipe.imageUrl}) center/cover no-repeat` }}></div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-meta title-sm" style={{ color: 'var(--primary)' }}>{recipe.difficulty}</span>
                    <span className="text-meta title-sm">{recipe.prepTime}</span>
                  </div>
                  <h3 className="title-md mb-2">{recipe.title}</h3>
                  <p className="body-sm text-meta mb-4 flex-1">{recipe.description.substring(0, 100)}...</p>
                  
                  <div className="flex items-center gap-3 mt-auto">
                    <img src={recipe.author.avatar} alt={recipe.author.name} style={{ width: '3.2rem', height: '3.2rem', borderRadius: '50%' }} />
                    <span className="title-sm" style={{ fontSize: '1.2rem' }}>{recipe.author.name}</span>
                  </div>
                </div>
              </Link>
            </div>
          )) : (
            <div className="title-md text-meta col-span-full text-center py-16">No recipes available.</div>
          )}
        </div>
      </section>
    </main>
  );
}
