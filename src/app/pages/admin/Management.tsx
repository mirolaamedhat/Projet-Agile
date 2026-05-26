import React, { useState } from 'react';
import { useLibrary } from '../../contexts/LibraryContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Tabs, 
  Tab, 
  List, 
  ListItem, 
  ListItemText, 
  Button, 
  Divider,
  Alert,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { Book as BookIcon, User as UserIcon, Calendar, CheckCircle, XCircle, PlusCircle, UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export function AdminManagement() {
  const [tabValue, setTabValue] = useState(0);
  const { reservations, loans, books, createLoan, returnBook, isBookAvailable } = useLibrary();
  const { users, addUser } = useAuth();
  
  const [openUserDialog, setOpenUserDialog] = useState(false);
  const [openLoanDialog, setOpenLoanDialog] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { register: regLoan, handleSubmit: handleLoanSubmit, reset: resetLoan } = useForm();

  const activeReservations = reservations.filter(r => r.status === 'pending');
  const activeLoans = loans.filter(l => l.status === 'active');

  const onAddUser = (data: any) => {
    const result = addUser(data.email, data.name, data.role);
    if (result.success) {
      setOpenUserDialog(false);
      reset();
    } else {
      alert(result.message);
    }
  };

  const onManualLoan = (data: any) => {
    const result = createLoan(data.bookId, data.userId);
    if (result.success) {
      setOpenLoanDialog(false);
      resetLoan();
    } else {
      alert(result.message);
    }
  };

  const handleCreateLoanFromRes = (res: any) => {
    createLoan(res.bookId, res.userId, res.id);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4">Gestion de la Bibliothèque</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="outlined" 
              startIcon={<UserPlus size={18} />}
              onClick={() => setOpenUserDialog(true)}
            >
              Inscrire un Lecteur
            </Button>
            <Button 
              variant="contained" 
              startIcon={<PlusCircle size={18} />}
              onClick={() => setOpenLoanDialog(true)}
              sx={{ bgcolor: '#1e293b' }}
            >
              Nouveau Prêt
            </Button>
          </Box>
        </Box>
        
        <Paper sx={{ width: '100%' }}>
          <Tabs 
            value={tabValue} 
            onChange={(_, newValue) => setTabValue(newValue)} 
            centered
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab label={`Réservations (${activeReservations.length})`} />
            <Tab label={`Prêts en cours (${activeLoans.length})`} />
            <Tab label={`Lecteurs (${users.length})`} />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {activeReservations.length > 0 ? (
              <List>
                {activeReservations.map(res => {
                  const book = books.find(b => b.id === res.bookId);
                  const userName = users.find(u => u.id === res.userId)?.name || res.userId;
                  return (
                    <Paper key={res.id} variant="outlined" sx={{ mb: 2, p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">{book?.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Réservé par : <strong>{userName}</strong> le {new Date(res.date).toLocaleDateString()}
                          </Typography>
                        </Box>
                        <Button 
                          variant="contained" 
                          color="success" 
                          startIcon={<CheckCircle size={18} />}
                          onClick={() => handleCreateLoanFromRes(res)}
                        >
                          Valider le Prêt
                        </Button>
                      </Box>
                    </Paper>
                  );
                })}
              </List>
            ) : (
              <Alert severity="info">Aucune réservation en attente.</Alert>
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {activeLoans.length > 0 ? (
              <List>
                {activeLoans.map(loan => {
                  const book = books.find(b => b.id === loan.bookId);
                  const userName = users.find(u => u.id === loan.userId)?.name || loan.userId;
                  const isOverdue = new Date() > new Date(loan.dueDate);
                  return (
                    <Paper key={loan.id} variant="outlined" sx={{ mb: 2, p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">{book?.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Emprunté par : <strong>{userName}</strong>
                          </Typography>
                          <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                            <Chip 
                              size="small" 
                              label={`Échéance : ${new Date(loan.dueDate).toLocaleDateString()}`}
                              color={isOverdue ? "error" : "default"}
                            />
                            {isOverdue && <Chip size="small" label="En retard" color="error" />}
                          </Box>
                        </Box>
                        <Button 
                          variant="outlined" 
                          color="primary"
                          onClick={() => returnBook(loan.id)}
                        >
                          Enregistrer Retour
                        </Button>
                      </Box>
                    </Paper>
                  );
                })}
              </List>
            ) : (
              <Alert severity="info">Aucun prêt en cours.</Alert>
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <List>
              {users.map(u => (
                <ListItem key={u.id} divider>
                  <ListItemText 
                    primary={u.name} 
                    secondary={`${u.email} - Rôle: ${u.role}`} 
                  />
                  <Chip 
                    label={u.role === 'admin' ? 'Gestionnaire' : 'Lecteur'} 
                    size="small" 
                    color={u.role === 'admin' ? 'error' : 'primary'}
                    variant="outlined"
                  />
                </ListItem>
              ))}
            </List>
          </TabPanel>
        </Paper>
      </Box>

      {/* Dialog: Register User */}
      <Dialog open={openUserDialog} onClose={() => setOpenUserDialog(false)}>
        <DialogTitle>Inscrire un nouveau lecteur</DialogTitle>
        <form onSubmit={handleSubmit(onAddUser)}>
          <DialogContent>
            <TextField
              margin="dense"
              label="Nom complet"
              fullWidth
              variant="outlined"
              {...register('name', { required: 'Requis' })}
              error={!!errors.name}
            />
            <TextField
              margin="dense"
              label="Email"
              fullWidth
              variant="outlined"
              {...register('email', { required: 'Requis', pattern: /^\S+@\S+$/i })}
              error={!!errors.email}
            />
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Rôle</InputLabel>
              <Select
                defaultValue="user"
                label="Rôle"
                {...register('role')}
              >
                <MenuItem value="user">Lecteur</MenuItem>
                <MenuItem value="admin">Gestionnaire</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenUserDialog(false)}>Annuler</Button>
            <Button type="submit" variant="contained">Inscrire</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Dialog: Manual Loan */}
      <Dialog open={openLoanDialog} onClose={() => setOpenLoanDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Enregistrer un nouveau prêt</DialogTitle>
        <form onSubmit={handleLoanSubmit(onManualLoan)}>
          <DialogContent>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Lecteur</InputLabel>
              <Select
                {...regLoan('userId', { required: true })}
                label="Lecteur"
              >
                {users.map(u => (
                  <MenuItem key={u.id} value={u.id}>{u.name} ({u.email})</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Ouvrage disponible</InputLabel>
              <Select
                {...regLoan('bookId', { required: true })}
                label="Ouvrage disponible"
              >
                {books.filter(b => isBookAvailable(b.id)).map(b => (
                  <MenuItem key={b.id} value={b.id}>{b.title} - {b.author}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenLoanDialog(false)}>Annuler</Button>
            <Button type="submit" variant="contained" color="primary">Enregistrer le prêt</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}
