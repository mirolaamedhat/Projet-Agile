import { useState } from 'react';
import { Link } from 'react-router';
import { Search, MapPin, CheckCircle, XCircle, BookMarked } from 'lucide-react';
import { mockBooks } from '../../data/mockData';
import { Book } from '../../types';

export function ReaderCatalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(mockBooks.map(book => book.category)))];

  const filteredBooks = mockBooks.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleReserve = (book: Book) => {
    alert(`Réservation effectuée pour "${book.title}". Vous serez notifié dès que l'ouvrage sera disponible.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Catalogue des ouvrages</h2>
        <p className="text-slate-600">Recherchez et réservez des livres disponibles à la bibliothèque</p>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 border border-slate-200">
        <nav className="flex gap-4">
          <Link
            to="/lecteur/catalogue"
            className="px-4 py-2 bg-slate-700 text-white rounded-lg font-medium"
          >
            Catalogue
          </Link>
          <Link
            to="/lecteur/reservations"
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
          >
            Mes réservations
          </Link>
        </nav>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher par titre, auteur ou ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            />
          </div>
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            >
              <option value="all">Toutes les catégories</option>
              {categories.filter(c => c !== 'all').map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 text-slate-600">
        {filteredBooks.length} ouvrage{filteredBooks.length > 1 ? 's' : ''} trouvé{filteredBooks.length > 1 ? 's' : ''}
      </div>

      {/* Book Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map(book => (
          <div key={book.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border border-slate-200">
            <div className="p-6">
              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {book.available ? (
                  <span className="flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Disponible
                  </span>
                ) : (
                  <span className="flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium">
                    <XCircle className="w-4 h-4" />
                    Emprunté
                  </span>
                )}
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                  {book.category}
                </span>
              </div>

              {/* Book Info */}
              <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2 min-h-[3.5rem]">
                {book.title}
              </h3>
              <p className="text-slate-700 mb-1">Par {book.author}</p>
              <p className="text-sm text-slate-500 mb-4">ISBN: {book.isbn}</p>

              {/* Location */}
              <div className="flex items-start gap-2 mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <MapPin className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-800">Emplacement</p>
                  <p className="text-sm text-slate-600">{book.location}</p>
                </div>
              </div>

              {/* Reserve Button */}
              {book.available ? (
                <button
                  onClick={() => handleReserve(book)}
                  className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <BookMarked className="w-4 h-4" />
                  Réserver
                </button>
              ) : (
                <button
                  disabled
                  className="w-full px-4 py-2 bg-slate-200 text-slate-500 rounded-lg cursor-not-allowed font-medium"
                >
                  Non disponible
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md border border-slate-200">
          <p className="text-slate-500 text-lg">Aucun ouvrage trouvé avec ces critères</p>
        </div>
      )}
    </div>
  );
}
