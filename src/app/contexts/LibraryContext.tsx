import React, { createContext, useContext, useState, useEffect } from 'react';
import { Book, Reservation, Loan } from '../types';
import { mockBooks } from '../data/mockData';

interface LibraryContextType {
  books: Book[];
  reservations: Reservation[];
  loans: Loan[];
  reserveBook: (bookId: string, userId: string) => { success: boolean; message: string };
  cancelReservation: (reservationId: string) => void;
  createLoan: (bookId: string, userId: string, reservationId?: string) => { success: boolean; message: string };
  returnBook: (loanId: string) => void;
  isBookAvailable: (bookId: string) => boolean;
  getUserReservations: (userId: string) => (Reservation & { book: Book })[];
  getUserLoans: (userId: string) => (Loan & { book: Book })[];
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [books] = useState<Book[]>(mockBooks);
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('reservations');
    return saved ? JSON.parse(saved) : [];
  });
  const [loans, setLoans] = useState<Loan[]>(() => {
    const saved = localStorage.getItem('loans');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('loans', JSON.stringify(loans));
  }, [loans]);

  const isBookAvailable = (bookId: string) => {
    const activeLoan = loans.find(l => l.bookId === bookId && l.status === 'active');
    const pendingReservation = reservations.find(r => r.bookId === bookId && r.status === 'pending');
    return !activeLoan && !pendingReservation;
  };

  const reserveBook = (bookId: string, userId: string) => {
    if (!isBookAvailable(bookId)) {
      return { success: false, message: 'Livre non disponible' };
    }

    const newReservation: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      bookId,
      userId,
      date: new Date().toISOString(),
      status: 'pending'
    };

    setReservations(prev => [...prev, newReservation]);
    return { success: true, message: 'Réservation effectuée' };
  };

  const cancelReservation = (reservationId: string) => {
    setReservations(prev => prev.map(r => 
      r.id === reservationId ? { ...r, status: 'cancelled' } : r
    ));
  };

  const createLoan = (bookId: string, userId: string, reservationId?: string) => {
    // If there's a reservation, it must be the one for this user
    const pendingRes = reservations.find(r => r.bookId === bookId && r.status === 'pending');
    if (pendingRes && pendingRes.userId !== userId) {
      return { success: false, message: 'Ce livre est réservé par un autre lecteur' };
    }

    const startDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(startDate.getDate() + 21); // 3 weeks loan

    const newLoan: Loan = {
      id: Math.random().toString(36).substr(2, 9),
      bookId,
      userId,
      startDate: startDate.toISOString(),
      dueDate: dueDate.toISOString(),
      status: 'active'
    };

    setLoans(prev => [...prev, newLoan]);

    if (reservationId) {
      setReservations(prev => prev.map(r => 
        r.id === reservationId ? { ...r, status: 'fulfilled' } : r
      ));
    } else if (pendingRes && pendingRes.userId === userId) {
      setReservations(prev => prev.map(r => 
        r.id === pendingRes.id ? { ...r, status: 'fulfilled' } : r
      ));
    }

    return { success: true, message: 'Prêt enregistré' };
  };

  const returnBook = (loanId: string) => {
    setLoans(prev => prev.map(l => 
      l.id === loanId ? { ...l, status: 'returned', returnDate: new Date().toISOString() } : l
    ));
  };

  const getUserReservations = (userId: string) => {
    return reservations
      .filter(r => r.userId === userId && r.status === 'pending')
      .map(r => ({
        ...r,
        book: books.find(b => b.id === r.bookId)!
      }));
  };

  const getUserLoans = (userId: string) => {
    return loans
      .filter(l => l.userId === userId && l.status === 'active')
      .map(l => ({
        ...l,
        book: books.find(b => b.id === l.bookId)!
      }));
  };

  return (
    <LibraryContext.Provider value={{ 
      books, 
      reservations, 
      loans, 
      reserveBook, 
      cancelReservation, 
      createLoan, 
      returnBook, 
      isBookAvailable,
      getUserReservations,
      getUserLoans
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}
