import { Link } from 'react-router';
import { Calendar, Book, CheckCircle, Clock, XCircle } from 'lucide-react';
import { mockReservations, mockBooks } from '../../data/mockData';

export function ReaderReservations() {
  const currentUserId = 'U001';

  const userReservations = mockReservations
    .filter(res => res.userId === currentUserId)
    .map(reservation => {
      const book = mockBooks.find(b => b.id === reservation.bookId);
      return { ...reservation, book };
    });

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

  const handleCancel = (reservationId: string) => {
    if (confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      alert(`Réservation ${reservationId} annulée avec succès`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Mes réservations</h2>
        <p className="text-slate-600">Consultez et gérez vos réservations en cours</p>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 border border-slate-200">
        <nav className="flex gap-4">
          <Link
            to="/lecteur/catalogue"
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
          >
            Catalogue
          </Link>
          <Link
            to="/lecteur/reservations"
            className="px-4 py-2 bg-slate-700 text-white rounded-lg font-medium"
          >
            Mes réservations
          </Link>
        </nav>
      </div>

      {/* Reservations List */}
      {userReservations.length > 0 ? (
        <div className="space-y-4">
          {userReservations.map(({ id, book, reservationDate, status }) => (
            <div key={id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-slate-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Book className="w-6 h-6 text-slate-700" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 mb-1">
                        {book?.title || 'Ouvrage inconnu'}
                      </h3>
                      <p className="text-slate-700 mb-2">Par {book?.author || 'Auteur inconnu'}</p>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Réservé le {new Date(reservationDate).toLocaleDateString('fr-FR')}</span>
                        </div>
                        {book && (
                          <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium">
                            {book.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-3">
                  {getStatusBadge(status)}

                  {status === 'pending' && (
                    <button
                      onClick={() => handleCancel(id)}
                      className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors text-sm font-medium"
                    >
                      Annuler la réservation
                    </button>
                  )}

                  {status === 'fulfilled' && (
                    <p className="text-sm text-emerald-600 font-medium">
                      Ouvrage prêt à être emprunté
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center border border-slate-200">
          <Book className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Aucune réservation
          </h3>
          <p className="text-slate-600 mb-6">
            Vous n'avez pas encore de réservations en cours
          </p>
          <Link
            to="/lecteur/catalogue"
            className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors font-medium"
          >
            Consulter le catalogue
          </Link>
        </div>
      )}
    </div>
  );
}
