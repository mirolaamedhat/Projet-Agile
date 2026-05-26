import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { 
  Box, 
  Button, 
  Container, 
  TextField, 
  Typography, 
  Paper,
  Alert,
  Snackbar
} from '@mui/material';
import { useForm } from 'react-hook-form';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    const result = login(data.email, data.password);
    if (result.success) {
      navigate('/profil');
    } else {
      setError(result.message || 'Une erreur est survenue');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            Connexion
          </Typography>
          
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              margin="normal"
              fullWidth
              label="Email"
              autoComplete="email"
              autoFocus
              {...register('email', { required: 'L\'email est requis', pattern: { value: /^\S+@\S+$/i, message: 'Email invalide' } })}
              error={!!errors.email}
              helperText={errors.email?.message as string}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Mot de passe"
              type="password"
              autoComplete="current-password"
              {...register('password', { required: 'Le mot de passe est requis' })}
              error={!!errors.password}
              helperText={errors.password?.message as string}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5, bgcolor: '#1e293b', '&:hover': { bgcolor: '#334155' } }}
            >
              Se connecter
            </Button>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2">
                Pas encore de compte ?{' '}
                <Link to="/inscription" style={{ color: '#1976d2', textDecoration: 'none' }}>
                  S'inscrire
                </Link>
              </Typography>
              <Box sx={{ mt: 2, p: 1, bgcolor: '#f1f5f9', borderRadius: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  Admin: admin@bibliotheque.fr / adminpassword
                </Typography>
              </Box>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}
