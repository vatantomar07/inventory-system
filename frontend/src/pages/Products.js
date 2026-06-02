import React, { useState, useEffect } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Box, Alert } from '@mui/material';
import { api } from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', price: '', quantity: '' });
  const [error, setError] = useState('');

  const fetchProducts = () => {
    api.get('/products/').then(res => setProducts(res.data)).catch(console.error);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/products/', {
        ...form,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity, 10)
      });
      setForm({ name: '', sku: '', price: '', quantity: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create product');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Products</Typography>
      
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>Add New Product</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <TextField label="Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <TextField label="SKU" required value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} />
          <TextField label="Price" type="number" required inputProps={{ min: "0.01", step: "0.01" }} value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
          <TextField label="Quantity" type="number" required inputProps={{ min: "0" }} value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
          <Button type="submit" variant="contained" color="primary" sx={{ height: '56px' }}>Add</Button>
        </form>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock Quantity</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.sku}</TableCell>
                <TableCell>${row.price.toFixed(2)}</TableCell>
                <TableCell>{row.quantity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}