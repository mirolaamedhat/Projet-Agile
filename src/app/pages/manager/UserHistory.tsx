import { Link, useParams } from 'react-router';
import { ArrowLeft, Calendar, BookOpen, CheckCircle, Clock } from 'lucide-react';
import { mockUsers, mockLoans, mockBooks } from '../../data/mockData';

export function ManagerUserHistory() {
  const { userId } = useParams<{ userId: string }>();

  const user = mockUsers.find(u => u.id === userId);

  const userLoans = mockLoans
    .filter(loan => loan.userId === userId)
    .map(loan => {
      const book = mockBooks.find(b => b.id === loan.bookId);
      return { ...loan, book };
    })
    .sort((a, b) => new Date(b.loanDate).getTime() - new Date(a.loanDate).getTime());

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Usager non trouvé</h2>
          <Link
            to="/gestionnaire/usagers"
            className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
          >
            Retour à la liste des usagers
          </Link>
        </div>
      </div>
    );
  }

  const activeLoans = userLoans.filter(l => l.status === 'active');
  const returnedLoans = userLoans.filter(l => l.status === 'returned');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        to="/gestionnaire/usagers"
        className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-600 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Retour à la liste des usagers
      </Link>

      {/* User Info */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">
          Historique de {user.firstName} {user.lastName}
        </h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-slate-500">ID Usager:</span>
            <p className="font-medium text-slate-800">{user.id}</p>
          </div>
          <div>
            <span className="text-slate-500">Email:</span>
            <p className="font-medium text-slate-800">{user.email}</p>
          </div>
          <div>
            <span className="text-slate-500">Téléphone:</span>
            <p className="font-medium text-slate-800">{user.phone}</p>
          </div>
          <div>
            <span className="text-slate-500">Date d'inscription:</span>
            <p className="font-medium text-slate-800">
              {new Date(user.registrationDate).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div>
            <span className="text-slate-500">Statut:</span>
            <p className="font-medium text-slate-800">
              {user.status === 'active' ? 'Actif' : 'Suspendu'}
            </p>
          </div>
        </div>
      </div>

      {/* Active Loans */}
      {activeLoans.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-amber-600" />
            Prêts en cours ({activeLoans.length})
          </h3>
          <div className="space-y-4">
            {activeLoans.map(({ id, book, loanDate, dueDate }) => (
              <div key={id} className="bg-white border border-slate-200 rounded-lg shadow-md p-6 border-l-4 border-amber-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-1">
                        {book?.title || 'Ouvrage inconnu'}
                      </h4>
                      <p className="text-slate-700 mb-2">Par {book?.author || 'Auteur inconnu'}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Emprunté le {new Date(loanDate).toLocaleDateString('fr-FR')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>À retourner le {new Date(dueDate).toLocaleDateString('fr-FR')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm font-medium whitespace-nowrap">
                    En cours
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Returned Loans */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-emerald-600" />
          Historique des prêts retournés ({returnedLoans.length})
        </h3>
        {returnedLoans.length > 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Ouvrage</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Date d'emprunt</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Date de retour prévue</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Date de retour effective</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-800">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {returnedLoans.map(({ id, book, loanDate, dueDate, returnDate }) => {
                    const wasLate = returnDate && new Date(returnDate) > new Date(dueDate);
                    return (
                      <tr key={id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-slate-800">{book?.title}</p>
                          <p className="text-sm text-slate-600">Par {book?.author}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(loanDate).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(dueDate).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {returnDate ? new Date(returnDate).toLocaleDateString('fr-FR') : 'N/A'}
                        </td>
                        <td className="px-6 py-4">
                          {wasLate ? (
                            <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-medium">
                              Retourné en retard
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                              Retourné à temps
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg shadow-md p-8 text-center">
            <p className="text-slate-600">Aucun prêt retourné dans l'historique</p>
          </div>
        )}
      </div>

      {userLoans.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-md p-12 text-center">
          <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Aucun historique de prêt
          </h3>
          <p className="text-slate-600">
            Cet usager n'a jamais emprunté d'ouvrage
          </p>
        </div>
      )}
    </div>
  );
}
