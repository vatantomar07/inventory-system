import React, { useState, useEffect } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Box, Alert } from '@mui/material';
import { api } from '../api';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ full_name: '', email: '', phone: '' });
  const [error, setError] = useState('');

  const fetchCustomers = () => {
    // Note: You will need to add a GET /customers/ endpoint in backend/main.py similarly to products
    api.get('/customers/').then(res => setCustomers(res.data)).catch(console.error);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/customers/', form);
      setForm({ full_name: '', email: '', phone: '' });
      fetchCustomers();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create customer');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Customers</Typography>
      
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>Add New Customer</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <TextField label="Full Name" required value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} />
          <TextField label="Email" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <TextField label="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <Button type="submit" variant="contained" color="primary" sx={{ height: '56px' }}>Add</Button>
        </form>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customers.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.full_name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.phone}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}