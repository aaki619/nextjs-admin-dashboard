


"use client"; 
import React, { useState, useEffect } from 'react';  
import { Container, Box, Typography, TextField, Button, Paper, Alert, CircularProgress } from '@mui/material';
import { loginUser } from '@/services/api';
import useAuthStore from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('emilys'); 
  const [password, setPassword] = useState('emilyspass');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); 
  
  
  const [mounted, setMounted] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();


  
  useEffect(() => {
    setMounted(true);
  }, []);

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  try {
    const data = await loginUser(username, password);
    
    
    if (data && (data.token || data.accessToken)) {
      const token = data.token || data.accessToken;
      login(data, token);
      router.push('/dashboard');
    } else {
      
      console.error("API Response without token:", data);
      throw new Error("Token not found in API response");
    }
  } catch (err) {
    setError('Login failed: ' + err.message);
  } finally {
    setLoading(false);
  }
};

   
  if (!mounted) return null;

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={6} sx={{ padding: 4, width: '100%', borderRadius: 3 }}>
          <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            Admin Login
          </Typography>
          
          <Typography variant="body2" align="center" sx={{ mb: 3, color: 'text.secondary' }}>
            Enter your credentials to access the dashboard
          </Typography>
          
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              fullWidth
              label="Username"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Password"
              type="password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{ mt: 4, mb: 2, py: 1.5, fontSize: '1rem', textTransform: 'none', borderRadius: 2 }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}