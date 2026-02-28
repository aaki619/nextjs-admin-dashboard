"use client";
import React, { useEffect, useState } from 'react';
import { 
  Container, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, TextField, TablePagination, 
  Typography, CircularProgress 
} from '@mui/material';
import useUserStore from '@/store/useUserStore';
import { useRouter } from 'next/navigation';  

export default function UsersPage() {
  const { users, total, loading, fetchUsers, searchUsersList } = useUserStore();
  const router = useRouter();  
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!search) {
      fetchUsers(rowsPerPage, page * rowsPerPage);
    }
  }, [page, rowsPerPage, search]);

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
      <Typography variant="h4" gutterBottom>Users Management</Typography>
      
      <TextField
        fullWidth
        label="Search Users by Name..."
        variant="outlined"
        value={search}
        onChange={handleSearch}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        {loading ? (
          <CircularProgress sx={{ display: 'block', m: '20px auto' }} />
        ) : (
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow 
                  key={user.id} 
                  hover 
                  sx={{ cursor: 'pointer' }} 
                  onClick={() => router.push(`/dashboard/users/${user.id}`)}  
                >
                  <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.company.name}</TableCell>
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
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </TableContainer>
    </Container>
  );
}