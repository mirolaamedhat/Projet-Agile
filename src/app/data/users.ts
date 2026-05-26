import { User } from '../types';

export const initialUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Administrateur',
    email: 'admin@bibliotheque.fr',
    password: 'adminpassword',
    role: 'admin'
  },
  {
    id: 'user-1',
    name: 'Jean Dupont',
    email: 'jean.dupont@email.fr',
    password: 'userpassword',
    role: 'user'
  }
];
