"use client";
import React, { useEffect, useState } from 'react';
import { 
  Container, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, TextField, TablePagination, 
  Typography, CircularProgress, Box, Button 
} from '@mui/material';
import useUserStore from '@/store/useUserStore';
import { useRouter } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function UsersPage() {
  const { users, total, loading, fetchUsers, searchUsersList } = useUserStore();
  const router = useRouter();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  
   
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);  
    if (!search) {
      fetchUsers(rowsPerPage, page * rowsPerPage);
    }
  }, [page, rowsPerPage, search, fetchUsers]);

   
  if (!mounted) return null;

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearch(query);
    if (query.length > 2) {
      searchUsersList(query);
    } else if (query.length === 0) {
      fetchUsers(rowsPerPage, 0);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.push('/dashboard')}>Back</Button>
        <Typography variant="h4">Users Management</Typography>
      </Box>
      
      <TextField
        fullWidth
        label="Search Users..."
        variant="outlined"
        value={search}
        onChange={handleSearch}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper} elevation={3}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
        ) : (
          <Table>
            <TableHead sx={{ bgcolor: '#1976d2' }}>
              <TableRow>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Email</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Gender</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Phone</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} hover sx={{ cursor: 'pointer' }} onClick={() => router.push(`/dashboard/users/${user.id}`)}>
                  <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.company?.name || 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        />
      </TableContainer>
    </Container>
  );
}