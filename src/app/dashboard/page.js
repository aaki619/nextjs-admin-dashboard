"use client";
import React, { useState, useEffect } from 'react';
 
import { Container, Typography, Grid, Card, CardContent, Button, Box } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function DashboardHome() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Welcome to Admin Dashboard
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
        Manage your Users and Products from here.
      </Typography>

       
      <Grid container spacing={4} justifyContent="center">
        {/* Users Section */}
        <Grid item xs={12} sm={6} md={4}>
          <Card elevation={4} sx={{ textAlign: 'center', p: 2 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>Users Section</Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                View, search, and manage all registered users.
              </Typography>
              <Button 
                variant="contained" 
                fullWidth 
                onClick={() => router.push('/dashboard/users')}
              >
                Go to Users
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Products Section */}
        <Grid item xs={12} sm={6} md={4}>
          <Card elevation={4} sx={{ textAlign: 'center', p: 2 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>Products Section</Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                Browse products, filter by category, and see details.
              </Typography>
              <Button 
                variant="contained" 
                color="secondary" 
                fullWidth 
                onClick={() => router.push('/dashboard/products')}
              >
                Go to Products
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}