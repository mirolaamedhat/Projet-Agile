import { useState } from 'react';
import { Link } from 'react-router';
import { BookCheck, Search } from 'lucide-react';
import { mockBooks, mockUsers } from '../../data/mockData';

export function ManagerLoans() {
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [searchBookQuery, setSearchBookQuery] = useState('');

  const availableBooks = mockBooks.filter(book => book.available);

  const filteredBooks = availableBooks.filter(book =>
    book.title.toLowerCase().includes(searchBookQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchBookQuery.toLowerCase()) ||
    book.id.toLowerCase().includes(searchBookQuery.toLowerCase())
  );

  const handleLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !selectedBookId) {
      alert('Veuillez sélectionner un usager et un ouvrage');
      return;
    }

    const user = mockUsers.find(u => u.id === selectedUserId);
    const book = mockBooks.find(b => b.id === selectedBookId);

    if (user && book) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30);

      alert(
        `Prêt enregistré avec succès:\n\n` +
        `Usager: ${user.firstName} ${user.lastName}\n` +
        `Ouvrage: ${book.title}\n` +
        `Date de retour prévue: ${dueDate.toLocaleDateString('fr-FR')}`
      );

      setSelectedUserId('');
      setSelectedBookId('');
      setSearchBookQuery('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Enregistrer un prêt</h2>
        <p className="text-slate-600">Créez un nouveau prêt pour un usager</p>
      </div>

      {/* Navigation */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-4 mb-6 overflow-x-auto">
        <nav className="flex gap-4 min-w-max">
          <Link to="/gestionnaire/usagers" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Usagers
          </Link>
          <Link to="/gestionnaire/prets" className="px-4 py-2 bg-slate-700 text-white rounded-lg whitespace-nowrap">
            Prêts
          </Link>
          <Link to="/gestionnaire/retours" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Retours
          </Link>
          <Link to="/gestionnaire/reservations" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Réservations
          </Link>
          <Link to="/gestionnaire/catalogue" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Catalogue
          </Link>
        </nav>
      </div>

      {/* Loan Form */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6">
        <form onSubmit={handleLoan} className="space-y-6">
          {/* User Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Sélectionner un usager *
            </label>
            <select
              required
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            >
              <option value="">-- Choisir un usager --</option>
              {mockUsers.filter(u => u.status === 'active').map(user => (
                <option key={user.id} value={user.id}>
                  {user.id} - {user.firstName} {user.lastName} ({user.email})
                </option>
              ))}
            </select>
          </div>

          {/* Book Search */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Rechercher un ouvrage disponible
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par titre, auteur ou ID..."
                value={searchBookQuery}
                onChange={(e) => setSearchBookQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Book Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Sélectionner un ouvrage *
            </label>
            <div className="max-h-64 overflow-y-auto border border-slate-300 rounded-lg">
              {filteredBooks.length > 0 ? (
                <div className="divide-y divide-slate-200">
                  {filteredBooks.map(book => (
                    <label
                      key={book.id}
                      className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-slate-50 transition-colors ${
                        selectedBookId === book.id ? 'bg-slate-100' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="book"
                        value={book.id}
                        checked={selectedBookId === book.id}
                        onChange={(e) => setSelectedBookId(e.target.value)}
                        className="w-4 h-4 text-slate-700 focus:ring-slate-500"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-slate-800">{book.title}</p>
                        <p className="text-sm text-slate-600">Par {book.author} - {book.id}</p>
                        <p className="text-sm text-slate-500">{book.location}</p>
                      </div>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                        {book.category}
                      </span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  {searchBookQuery
                    ? 'Aucun ouvrage disponible trouvé'
                    : 'Utilisez la recherche pour trouver un ouvrage'}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-4">
            <p className="text-sm text-slate-700">
              <strong>Durée du prêt :</strong> 30 jours à partir de la date d'enregistrement
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center justify-center gap-2 text-lg font-medium"
          >
            <BookCheck className="w-6 h-6" />
            Enregistrer le prêt
          </button>
        </form>
      </div>
    </div>
  );
}
