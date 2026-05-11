import { Link } from 'react-router';
import { AlertCircle } from 'lucide-react';

export function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-lg shadow-md p-12 border border-slate-200">
        <AlertCircle className="w-20 h-20 text-rose-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Page non trouvée</h2>
        <p className="text-slate-600 mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors font-medium"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
