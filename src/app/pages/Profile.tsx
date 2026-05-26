import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLibrary } from '../contexts/LibraryContext';
import { useNavigate } from 'react-router';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Avatar, 
  Divider, 
  Button,
  Grid,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import { User as UserIcon, LogOut, Book as BookIcon, ShieldCheck, Clock, CalendarCheck } from 'lucide-react';

export function Profile() {
  const { user, logout, isAdmin } = useAuth();
  const { getUserReservations, getUserLoans, cancelReservation } = useLibrary();
  const navigate = useNavigate();

  if (!user) {
    navigate('/connexion');
    return null;
  }

  const reservations = getUserReservations(user.id);
  const loans = getUserLoans(user.id);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 3 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: isAdmin ? 'error.main' : 'primary.main' }}>
              <UserIcon size={40} />
            </Avatar>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h4">{user.name}</Typography>
                {isAdmin && (
                  <Chip 
                    icon={<ShieldCheck size={16} />} 
                    label="Admin" 
                    color="error" 
                    size="small" 
                    variant="outlined" 
                  />
                )}
              </Box>
              <Typography variant="body1" color="text.secondary">{user.email}</Typography>
            </Box>
            <Box sx={{ ml: 'auto' }}>
              <Button 
                variant="outlined" 
                color="error" 
                startIcon={<LogOut size={18} />}
                onClick={handleLogout}
              >
                Déconnexion
              </Button>
            </Box>
          </Box>
          
          <Divider sx={{ mb: 4 }} />
          
          <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BookIcon size={24} /> Mes Activités
          </Typography>
          
          <Grid container spacing={3} sx={{ mt: 1, mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h3" color="primary">{loans.length}</Typography>
                <Typography variant="body2" color="text.secondary">Prêts en cours</Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h3" color="primary">{reservations.length}</Typography>
                <Typography variant="body2" color="text.secondary">Réservations</Typography>
              </Paper>
            </Grid>
          </Grid>

          <Grid container spacing={4}>
            {/* Active Loans */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Mes Prêts</Typography>
              <Paper variant="outlined" sx={{ borderRadius: 2 }}>
                {loans.length > 0 ? (
                  <List>
                    {loans.map(loan => (
                      <ListItem key={loan.id} divider>
                        <ListItemIcon><CalendarCheck size={20} className="text-blue-600" /></ListItemIcon>
                        <ListItemText 
                          primary={loan.book.title} 
                          secondary={`Retour prévu le ${new Date(loan.dueDate).toLocaleDateString()}`}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Aucun prêt en cours</Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            {/* Reservations */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Mes Réservations</Typography>
              <Paper variant="outlined" sx={{ borderRadius: 2 }}>
                {reservations.length > 0 ? (
                  <List>
                    {reservations.map(res => (
                      <ListItem 
                        key={res.id} 
                        divider
                        sx={{ px: 2, py: 1.5 }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <Clock size={20} className="text-amber-600" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={res.book.title} 
                          secondary={`Réservé le ${new Date(res.date).toLocaleDateString()}`}
                          sx={{ my: 0 }}
                        />
                        <Button 
                          size="small" 
                          color="error" 
                          variant="text"
                          onClick={() => cancelReservation(res.id)}
                          sx={{ ml: 1, flexShrink: 0 }}
                        >
                          Annuler
                        </Button>
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Aucune réservation</Typography>
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>

          {isAdmin && (
            <Box sx={{ mt: 6, p: 3, bgcolor: '#fff5f5', border: '1px solid #feb2b2', borderRadius: 2 }}>
              <Typography variant="h6" color="error.main" gutterBottom>
                Panel d'Administration
              </Typography>
              <Typography variant="body2" gutterBottom>
                Gérez les prêts, les retours et les réservations de la bibliothèque.
              </Typography>
              <Button 
                variant="contained" 
                color="error" 
                sx={{ mt: 1 }}
                onClick={() => navigate('/admin/gestion')}
              >
                Accéder à la gestion
              </Button>
            </Box>
          )}

          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Button 
              variant="contained" 
              onClick={() => navigate('/lecteur/catalogue')}
              sx={{ py: 1.5, px: 4, bgcolor: '#1e293b', '&:hover': { bgcolor: '#334155' } }}
            >
              Consulter le catalogue
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
