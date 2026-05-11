import { useState } from 'react';
import { Link } from 'react-router';
import { BookX, AlertTriangle, CheckCircle } from 'lucide-react';
import { mockLoans, mockBooks, mockUsers } from '../../data/mockData';

export function ManagerReturns() {
  const [selectedLoanId, setSelectedLoanId] = useState('');

  const activeLoans = mockLoans
    .filter(loan => loan.status === 'active')
    .map(loan => {
      const book = mockBooks.find(b => b.id === loan.bookId);
      const user = mockUsers.find(u => u.id === loan.userId);
      const dueDate = new Date(loan.dueDate);
      const isOverdue = dueDate < new Date();

      return { ...loan, book, user, isOverdue };
    });

  const handleReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoanId) {
      alert('Veuillez sélectionner un prêt');
      return;
    }

    const loan = activeLoans.find(l => l.id === selectedLoanId);
    if (loan) {
      const message = loan.isOverdue
        ? `Retour enregistré avec succès (RETARD)\n\nUsager: ${loan.user?.firstName} ${loan.user?.lastName}\nOuvrage: ${loan.book?.title}\n\nCe prêt était en retard.`
        : `Retour enregistré avec succès\n\nUsager: ${loan.user?.firstName} ${loan.user?.lastName}\nOuvrage: ${loan.book?.title}`;

      alert(message);
      setSelectedLoanId('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Enregistrer un retour</h2>
        <p className="text-slate-600">Marquez les livres empruntés comme retournés</p>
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
          <Link to="/gestionnaire/retours" className="px-4 py-2 bg-slate-700 text-white rounded-lg whitespace-nowrap">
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

      {/* Return Form */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6">
        {activeLoans.length > 0 ? (
          <form onSubmit={handleReturn} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Sélectionner le prêt à retourner *
              </label>
              <div className="max-h-96 overflow-y-auto border border-slate-300 rounded-lg">
                <div className="divide-y divide-slate-200">
                  {activeLoans.map(loan => (
                    <label
                      key={loan.id}
                      className={`flex items-start gap-3 p-4 cursor-pointer hover:bg-slate-50 transition-colors ${
                        selectedLoanId === loan.id ? 'bg-slate-100' : ''
                      } ${loan.isOverdue ? 'bg-rose-50 border-l-4 border-rose-500' : ''}`}
                    >
                      <input
                        type="radio"
                        name="loan"
                        value={loan.id}
                        checked={selectedLoanId === loan.id}
                        onChange={(e) => setSelectedLoanId(e.target.value)}
                        className="w-4 h-4 text-slate-700 focus:ring-slate-500 mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <p className="font-bold text-slate-800 text-lg">{loan.book?.title}</p>
                            <p className="text-sm text-slate-600">Par {loan.book?.author}</p>
                          </div>
                          {loan.isOverdue && (
                            <span className="flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-medium whitespace-nowrap">
                              <AlertTriangle className="w-4 h-4" />
                              En retard
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                          <div>
                            <span className="text-slate-500">Usager:</span>
                            <p className="font-medium text-slate-800">
                              {loan.user?.firstName} {loan.user?.lastName}
                            </p>
                          </div>
                          <div>
                            <span className="text-slate-500">Date d'emprunt:</span>
                            <p className="font-medium text-slate-800">
                              {new Date(loan.loanDate).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          <div>
                            <span className="text-slate-500">Date de retour prévue:</span>
                            <p className={`font-medium ${loan.isOverdue ? 'text-rose-700' : 'text-slate-800'}`}>
                              {new Date(loan.dueDate).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </div>

                        {loan.isOverdue && (
                          <div className="mt-2 flex items-center gap-2 text-sm text-rose-700">
                            <AlertTriangle className="w-4 h-4" />
                            <span>
                              Retard de {Math.floor((new Date().getTime() - new Date(loan.dueDate).getTime()) / (1000 * 60 * 60 * 24))} jour(s)
                            </span>
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center justify-center gap-2 text-lg font-medium"
            >
              <BookX className="w-6 h-6" />
              Enregistrer le retour
            </button>
          </form>
        ) : (
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              Aucun prêt en cours
            </h3>
            <p className="text-slate-600 mb-6">
              Tous les ouvrages empruntés ont été retournés
            </p>
            <Link
              to="/gestionnaire/prets"
              className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              Enregistrer un nouveau prêt
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
