import { Link } from 'react-router';
import { Calendar, User, BookMarked, CheckCircle, Clock, XCircle } from 'lucide-react';
import { mockReservations, mockBooks, mockUsers } from '../../data/mockData';

export function ManagerReservations() {
  const reservationsWithDetails = mockReservations.map(reservation => {
    const book = mockBooks.find(b => b.id === reservation.bookId);
    const user = mockUsers.find(u => u.id === reservation.userId);
    return { ...reservation, book, user };
  });

  const handleFulfill = (reservationId: string, bookTitle: string) => {
    if (confirm(`Marquer la réservation pour "${bookTitle}" comme satisfaite ?`)) {
      alert(`Réservation ${reservationId} marquée comme satisfaite. L'usager peut venir emprunter l'ouvrage.`);
    }
  };

  const handleCancel = (reservationId: string, bookTitle: string) => {
    if (confirm(`Annuler la réservation pour "${bookTitle}" ?`)) {
      alert(`Réservation ${reservationId} annulée`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
            <Clock className="w-4 h-4" />
            En attente
          </span>
        );
      case 'fulfilled':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            Satisfaite
          </span>
        );
      case 'cancelled':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium">
            <XCircle className="w-4 h-4" />
            Annulée
          </span>
        );
      default:
        return null;
    }
  };

  const pendingReservations = reservationsWithDetails.filter(r => r.status === 'pending');
  const otherReservations = reservationsWithDetails.filter(r => r.status !== 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Gestion des réservations</h2>
        <p className="text-slate-600">Consultez et gérez les réservations des usagers</p>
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
          <Link to="/gestionnaire/reservations" className="px-4 py-2 bg-slate-700 text-white rounded-lg whitespace-nowrap">
            Réservations
          </Link>
          <Link to="/gestionnaire/catalogue" className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors whitespace-nowrap">
            Catalogue
          </Link>
        </nav>
      </div>

      {/* Pending Reservations */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Réservations en attente</h3>
        {pendingReservations.length > 0 ? (
          <div className="space-y-4">
            {pendingReservations.map(({ id, book, user, reservationDate, status }) => (
              <div key={id} className="bg-white border border-slate-200 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookMarked className="w-6 h-6 text-slate-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-slate-800 mb-1">
                          {book?.title || 'Ouvrage inconnu'}
                        </h4>
                        <p className="text-slate-700 mb-2">Par {book?.author || 'Auteur inconnu'}</p>

                        <div className="grid md:grid-cols-2 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-slate-600">
                            <User className="w-4 h-4" />
                            <span>
                              <strong>{user?.firstName} {user?.lastName}</strong> ({user?.id})
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span>Réservé le {new Date(reservationDate).toLocaleDateString('fr-FR')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 lg:items-end">
                    {getStatusBadge(status)}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleFulfill(id, book?.title || '')}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                      >
                        Marquer comme satisfaite
                      </button>
                      <button
                        onClick={() => handleCancel(id, book?.title || '')}
                        className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors text-sm font-medium"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg shadow-md p-8 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <p className="text-slate-600">Aucune réservation en attente</p>
          </div>
        )}
      </div>

      {/* Other Reservations */}
      {otherReservations.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">Historique des réservations</h3>
          <div className="bg-white border border-slate-200 rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Ouvrage</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Usager</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Date de réservation</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {otherReservations.map(({ id, book, user, reservationDate, status }) => (
                    <tr key={id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{id}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-slate-800">{book?.title}</p>
                        <p className="text-sm text-slate-600">Par {book?.author}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-slate-800">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-sm text-slate-600">{user?.id}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(reservationDate).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
