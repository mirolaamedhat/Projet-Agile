import { useState } from 'react';
import { Link } from 'react-router';
import { BookPlus, Search, Edit, Trash2 } from 'lucide-react';
import { mockBooks } from '../../data/mockData';

export function ManagerCatalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddBookForm, setShowAddBookForm] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    location: ''
  });

  const filteredBooks = mockBooks.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.isbn.includes(searchQuery) ||
    book.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Nouvel ouvrage ajouté au catalogue:\n\n${newBook.title}\nPar ${newBook.author}\nISBN: ${newBook.isbn}`);
    setNewBook({ title: '', author: '', isbn: '', category: '', location: '' });
    setShowAddBookForm(false);
  };

  const handleEdit = (bookId: string, bookTitle: string) => {
    alert(`Modification de l'ouvrage ${bookId} - ${bookTitle}\n\nCette fonctionnalité permet de modifier les informations d'un ouvrage.`);
  };

  const handleDelete = (bookId: string, bookTitle: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${bookTitle}" du catalogue ?`)) {
      alert(`Ouvrage ${bookId} supprimé du catalogue`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Gestion du catalogue</h2>
        <p className="text-slate-600">Ajoutez, modifiez ou supprimez des ouvrages du catalogue</p>
      </div>

      {/* Navigation */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-4 mb-6 overflow-x-auto">
        <nav className="flex gap-4 min-w-max">
          <Link to="/gestionnaire/usagers" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Usagers
          </Link>
          <Link to="/gestionnaire/prets" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Prêts
          </Link>
          <Link to="/gestionnaire/retours" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Retours
          </Link>
          <Link to="/gestionnaire/reservations" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Réservations
          </Link>
          <Link to="/gestionnaire/catalogue" className="px-4 py-2 bg-slate-700 text-white rounded-lg whitespace-nowrap">
            Catalogue
          </Link>
        </nav>
      </div>

      {/* Actions */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher un ouvrage..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowAddBookForm(!showAddBookForm)}
            className="px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <BookPlus className="w-5 h-5" />
            Ajouter un ouvrage
          </button>
        </div>
      </div>

      {/* Add Book Form */}
      {showAddBookForm && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Nouvel ouvrage</h3>
          <form onSubmit={handleAddBook} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Titre *</label>
              <input
                type="text"
                required
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Auteur *</label>
              <input
                type="text"
                required
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">ISBN *</label>
              <input
                type="text"
                required
                value={newBook.isbn}
                onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Catégorie *</label>
              <input
                type="text"
                required
                value={newBook.category}
                onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="Ex: Roman, Science-Fiction, Essai..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Emplacement *</label>
              <input
                type="text"
                required
                value={newBook.location}
                onChange={(e) => setNewBook({ ...newBook, location: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="Ex: Rayon A - Étagère 3"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
              >
                Ajouter au catalogue
              </button>
              <button
                type="button"
                onClick={() => setShowAddBookForm(false)}
                className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Books Table */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Titre</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Auteur</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">ISBN</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Catégorie</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Emplacement</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Statut</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBooks.map(book => (
                <tr key={book.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{book.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{book.title}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{book.author}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{book.isbn}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{book.location}</td>
                  <td className="px-6 py-4">
                    {book.available ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                        Disponible
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-medium">
                        Emprunté
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(book.id, book.title)}
                        className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(book.id, book.title)}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredBooks.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-12 text-center">
          <p className="text-slate-500 text-lg">Aucun ouvrage trouvé</p>
        </div>
      )}
    </div>
  );
}
