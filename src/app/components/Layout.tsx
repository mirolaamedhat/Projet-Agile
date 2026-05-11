import { Outlet, Link, useLocation } from 'react-router';
import { BookOpen } from 'lucide-react';

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-800 shadow-lg border-b-4 border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-slate-100" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-100 tracking-wide">Bibliothèque du Massif Central</h1>
              <p className="text-sm text-slate-300">Système de gestion bibliothécaire</p>
            </div>
          </Link>
          {!isHome && (
            <Link
              to="/"
              className="px-5 py-2.5 bg-slate-700 text-slate-100 rounded-lg hover:bg-slate-600 transition-colors font-medium"
            >
              Retour à l'accueil
            </Link>
          )}
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-slate-800 text-slate-300 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>© 2026 Bibliothèque du Massif Central - Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}
