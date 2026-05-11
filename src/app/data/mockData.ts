import { Book, User, Loan, Reservation } from '../types';

export const mockBooks: Book[] = [
  {
    id: 'B001',
    title: 'Veiller sur elle',
    author: 'Jean-Baptiste Andrea',
    isbn: '978-2070612758',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B002',
    title: 'Des diables et des saints',
    author: 'Jean-Baptiste Andrea',
    isbn: '978-2253004226',
    category: 'Littérature',
    location: 'A1',
    available: false,
    reservedBy: 'U001'
  },
  {
    id: 'B003',
    title: 'Psychopompe',
    author: 'Amélie Nothomb',
    isbn: '978-2226487445',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B004',
    title: 'Changer l\'eau des fleurs',
    author: 'Valérie Perrin',
    isbn: '978-2226393876',
    category: 'Littérature',
    location: 'A1',
    available: false
  },
  {
    id: 'B005',
    title: 'Les oubliés du dimanche',
    author: 'Valérie Perrin',
    isbn: '978-2226326447',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B006',
    title: 'Au revoir là-haut',
    author: 'Pierre Lemaitre',
    isbn: '978-2253183471',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B007',
    title: 'Les yeux de Mona',
    author: 'Thomas Schlesser',
    isbn: '978-2226487162',
    category: 'Littérature',
    location: 'A1',
    available: false,
    reservedBy: 'U002'
  },
  {
    id: 'B008',
    title: 'Ce qu\'il reste à faire',
    author: 'Marie de Chassey',
    isbn: '978-2226478450',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B009',
    title: 'Les tourmentés',
    author: 'Lucas Belvaux',
    isbn: '978-2226487384',
    category: 'Littérature',
    location: 'A1',
    available: true
  },
  {
    id: 'B010',
    title: 'Sur la plage',
    author: 'Juliette Willerval',
    isbn: '978-2226487278',
    category: 'Littérature',
    location: 'A1',
    available: false
  },
  {
    id: 'B011',
    title: 'Oskar et le comte',
    author: 'Jean-Baptiste Drouot',
    isbn: '978-2352043478',
    category: 'Jeunesse',
    location: 'A2',
    available: true
  },
  {
    id: 'B012',
    title: 'Rendez-vous à la piscine',
    author: 'Jean-Baptiste Drouot',
    isbn: '978-2917237885',
    category: 'Jeunesse',
    location: 'A2',
    available: true
  },
  {
    id: 'B013',
    title: 'J\'ai oublié mon exposé parce que...',
    author: 'D Cali, B Chaud',
    isbn: '978-2917237892',
    category: 'Jeunesse',
    location: 'A2',
    available: false,
    reservedBy: 'U003'
  },
  {
    id: 'B014',
    title: 'Sois jeune et tais toi: réponse à ceux qui critiquent la jeunesse',
    author: 'Salomé Saqué',
    isbn: '978-2228931847',
    category: 'SHS',
    location: 'A3',
    available: true
  },
  {
    id: 'B015',
    title: 'Le muguet rouge',
    author: 'Christian Bobin',
    isbn: '978-2070145447',
    category: 'Poésie',
    location: 'A4',
    available: true
  },
  {
    id: 'B016',
    title: 'Paroles',
    author: 'Jacques Prévert',
    isbn: '978-2070366033',
    category: 'Poésie',
    location: 'A4',
    available: true
  },
  {
    id: 'B017',
    title: 'L\'Ame du monde - 1',
    author: 'Frédéric Lenoir',
    isbn: '978-2266248877',
    category: 'Conte philosophique',
    location: 'A5',
    available: false
  },
  {
    id: 'B018',
    title: 'L\'Ame du monde - 2',
    author: 'Frédéric Lenoir',
    isbn: '978-2266298896',
    category: 'Conte philosophique',
    location: 'A5',
    available: true
  },
  {
    id: 'B019',
    title: 'Les quatre accords toltèques',
    author: 'Miguel Ruiz',
    isbn: '978-2889115884',
    category: 'Développement personnel',
    location: 'A6',
    available: true
  },
  {
    id: 'B020',
    title: 'Jung. Un voyage vers soi',
    author: 'Frédéric Lenoir',
    isbn: '978-2253257332',
    category: 'SHS',
    location: 'A3',
    available: true
  }
];

export const mockUsers: User[] = [
  {
    id: 'U001',
    firstName: 'Marie',
    lastName: 'Dubois',
    email: 'marie.dubois@email.com',
    phone: '06 12 34 56 78',
    registrationDate: '2025-01-15',
    status: 'active'
  },
  {
    id: 'U002',
    firstName: 'Pierre',
    lastName: 'Martin',
    email: 'pierre.martin@email.com',
    phone: '06 98 76 54 32',
    registrationDate: '2025-02-03',
    status: 'active'
  },
  {
    id: 'U003',
    firstName: 'Sophie',
    lastName: 'Lefebvre',
    email: 'sophie.lefebvre@email.com',
    phone: '06 23 45 67 89',
    registrationDate: '2024-12-10',
    status: 'active'
  },
  {
    id: 'U004',
    firstName: 'Jean',
    lastName: 'Rousseau',
    email: 'jean.rousseau@email.com',
    phone: '06 11 22 33 44',
    registrationDate: '2025-03-20',
    status: 'suspended'
  }
];

export const mockLoans: Loan[] = [
  {
    id: 'L001',
    bookId: 'B002',
    userId: 'U001',
    loanDate: '2026-04-20',
    dueDate: '2026-05-20',
    status: 'active'
  },
  {
    id: 'L002',
    bookId: 'B004',
    userId: 'U002',
    loanDate: '2026-04-25',
    dueDate: '2026-05-25',
    status: 'active'
  },
  {
    id: 'L003',
    bookId: 'B001',
    userId: 'U001',
    loanDate: '2026-03-15',
    returnDate: '2026-04-10',
    dueDate: '2026-04-15',
    status: 'returned'
  },
  {
    id: 'L004',
    bookId: 'B005',
    userId: 'U003',
    loanDate: '2026-03-20',
    returnDate: '2026-04-18',
    dueDate: '2026-04-20',
    status: 'returned'
  }
];

export const mockReservations: Reservation[] = [
  {
    id: 'R001',
    bookId: 'B002',
    userId: 'U001',
    reservationDate: '2026-04-18',
    status: 'fulfilled'
  },
  {
    id: 'R002',
    bookId: 'B007',
    userId: 'U002',
    reservationDate: '2026-05-01',
    status: 'pending'
  },
  {
    id: 'R003',
    bookId: 'B004',
    userId: 'U003',
    reservationDate: '2026-04-28',
    status: 'pending'
  }
];
