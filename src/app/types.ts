export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  location: string;
  available: boolean;
  reservedBy?: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  registrationDate: string;
  status: 'active' | 'suspended';
}

export interface Loan {
  id: string;
  bookId: string;
  userId: string;
  loanDate: string;
  returnDate?: string;
  dueDate: string;
  status: 'active' | 'returned' | 'overdue';
}

export interface Reservation {
  id: string;
  bookId: string;
  userId: string;
  reservationDate: string;
  status: 'pending' | 'fulfilled' | 'cancelled';
}
