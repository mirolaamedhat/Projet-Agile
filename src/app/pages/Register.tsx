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
  Alert
} from '@mui/material';
import { useForm } from 'react-hook-form';

export function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    const result = registerUser(data.email, data.name, data.password);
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
            Inscription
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
              label="Nom complet"
              autoFocus
              {...register('name', { required: 'Le nom est requis' })}
              error={!!errors.name}
              helperText={errors.name?.message as string}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Email"
              autoComplete="email"
              {...register('email', { required: 'L\'email est requis', pattern: { value: /^\S+@\S+$/i, message: 'Email invalide' } })}
              error={!!errors.email}
              helperText={errors.email?.message as string}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Mot de passe"
              type="password"
              {...register('password', { 
                required: 'Le mot de passe est requis', 
                minLength: { value: 8, message: '8 caractères minimum' },
                validate: {
                  hasNumber: (v) => /\d/.test(v) || 'Doit contenir au moins un chiffre',
                  hasUpper: (v) => /[A-Z]/.test(v) || 'Doit contenir au moins une majuscule'
                }
              })}
              error={!!errors.password}
              helperText={errors.password?.message as string}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5, bgcolor: '#1e293b', '&:hover': { bgcolor: '#334155' } }}
            >
              S'inscrire
            </Button>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2">
                Déjà un compte ?{' '}
                <Link to="/connexion" style={{ color: '#1976d2', textDecoration: 'none' }}>
                  Se connecter
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}
