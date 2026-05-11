import { Link } from 'react-router';
import { Book, Users, Library } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Library className="w-20 h-20 mx-auto mb-6 text-slate-200" />
          <h2 className="text-5xl font-bold mb-4 tracking-tight">
            Bienvenue à la Bibliothèque
          </h2>
          <p className="text-xl text-slate-200">
            Votre portail d'accès aux ressources littéraires du Massif Central
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="flex-1 bg-slate-50 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Interface Lecteur */}
            <Link
              to="/lecteur/catalogue"
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-slate-200 hover:border-slate-400"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-slate-700 transition-colors">
                  <Book className="w-9 h-9 text-slate-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  Espace Lecteur
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Consultez le catalogue, recherchez des ouvrages et gérez vos réservations
                </p>
                <ul className="text-left space-y-3 text-sm text-slate-700 w-full">
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Consulter le catalogue des ouvrages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Rechercher un livre par titre ou auteur</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Réserver des ouvrages disponibles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Voir vos réservations en cours</span>
                  </li>
                </ul>
              </div>
            </Link>

            {/* Interface Gestionnaire */}
            <Link
              to="/gestionnaire/usagers"
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-slate-200 hover:border-slate-400"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-slate-700 transition-colors">
                  <Users className="w-9 h-9 text-slate-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  Espace Gestionnaire
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Gérez les usagers, les prêts, les retours et le catalogue complet
                </p>
                <ul className="text-left space-y-3 text-sm text-slate-700 w-full">
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Inscrire et gérer les usagers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Enregistrer les prêts et retours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Consulter les réservations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-slate-500 mt-0.5">•</span>
                    <span>Gérer le catalogue (ajout, modification)</span>
                  </li>
                </ul>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
