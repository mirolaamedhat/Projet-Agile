import { useState } from 'react';
import { Link } from 'react-router';
import { UserPlus, Search, Eye, Ban, CheckCircle } from 'lucide-react';
import { mockUsers } from '../../data/mockData';

export function ManagerUsers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const filteredUsers = mockUsers.filter(user =>
    user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Nouvel usager inscrit : ${newUser.firstName} ${newUser.lastName}`);
    setNewUser({ firstName: '', lastName: '', email: '', phone: '' });
    setShowAddUserForm(false);
  };

  const handleToggleStatus = (userId: string, currentStatus: string) => {
    const action = currentStatus === 'active' ? 'suspendre' : 'réactiver';
    if (confirm(`Voulez-vous ${action} cet usager ?`)) {
      alert(`Usager ${userId} ${currentStatus === 'active' ? 'suspendu' : 'réactivé'}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Gestion des usagers</h2>
        <p className="text-slate-600">Inscrivez et gérez les usagers de la bibliothèque</p>
      </div>

      {/* Navigation */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-4 mb-6 overflow-x-auto">
        <nav className="flex gap-4 min-w-max">
          <Link to="/gestionnaire/usagers" className="px-4 py-2 bg-slate-700 text-white rounded-lg whitespace-nowrap">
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
          <Link to="/gestionnaire/catalogue" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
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
              placeholder="Rechercher un usager..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowAddUserForm(!showAddUserForm)}
            className="px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <UserPlus className="w-5 h-5" />
            Inscrire un usager
          </button>
        </div>
      </div>

      {/* Add User Form */}
      {showAddUserForm && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Nouveau usager</h3>
          <form onSubmit={handleAddUser} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Prénom</label>
              <input
                type="text"
                required
                value={newUser.firstName}
                onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Nom</label>
              <input
                type="text"
                required
                value={newUser.lastName}
                onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input
                type="email"
                required
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone</label>
              <input
                type="tel"
                required
                value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
              >
                Inscrire
              </button>
              <button
                type="button"
                onClick={() => setShowAddUserForm(false)}
                className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users List */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Nom complet</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Téléphone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Inscription</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Statut</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{user.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-800">{user.firstName} {user.lastName}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.phone}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(user.registrationDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">
                    {user.status === 'active' ? (
                      <span className="flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium w-fit">
                        <CheckCircle className="w-4 h-4" />
                        Actif
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium w-fit">
                        <Ban className="w-4 h-4" />
                        Suspendu
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        to={`/gestionnaire/usagers/${user.id}/historique`}
                        className="p-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                        title="Voir l'historique"
                      >
                        <Eye className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => handleToggleStatus(user.id, user.status)}
                        className={`p-2 rounded-lg transition-colors ${
                          user.status === 'active'
                            ? 'text-rose-600 hover:bg-rose-50'
                            : 'text-emerald-600 hover:bg-emerald-50'
                        }`}
                        title={user.status === 'active' ? 'Suspendre' : 'Réactiver'}
                      >
                        <Ban className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredUsers.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-12 text-center">
          <p className="text-slate-500 text-lg">Aucun usager trouvé</p>
        </div>
      )}
    </div>
  );
}
