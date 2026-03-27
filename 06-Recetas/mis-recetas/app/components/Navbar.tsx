"use client";

import Link from "next/link";
import { useAppContext } from "@/lib/AppContext";

export function Navbar() {
  const { user } = useAppContext();

  return (
    <nav className="nav-glass flex items-center justify-between" style={{ padding: 'var(--spacing-3) var(--spacing-8)' }}>
      <Link href="/" className="title-sm" style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '2rem', textDecoration: 'none' }}>
        Mis Recetas
      </Link>
      <div className="flex gap-4 items-center">
        <Link href="/" className="btn-ghost" style={{ textDecoration: 'none' }}>Browse</Link>
        <Link href="/favorites" className="btn-ghost" style={{ textDecoration: 'none' }}>Favorites</Link>
        {user ? (
          <Link href="/dashboard" className="btn-ghost" style={{ textDecoration: 'none' }}>Profile</Link>
        ) : (
          <Link href="/auth" className="btn-ghost" style={{ textDecoration: 'none' }}>Log In</Link>
        )}
      </div>
    </nav>
  );
}
