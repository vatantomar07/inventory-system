import React, { useState, useEffect } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Box, Alert, MenuItem } from '@mui/material';
import { api } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ customer_id: '', product_id: '', quantity: 1 });
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [ordRes, prodRes, custRes] = await Promise.all([
        api.get('/orders/'), // Ensure this endpoint exists in main.py
        api.get('/products/'),
        api.get('/customers/')
      ]);
      setOrders(ordRes.data);
      setProducts(prodRes.data);
      setCustomers(custRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const orderPayload = {
        customer_id: parseInt(form.customer_id),
        items: [{ product_id: parseInt(form.product_id), quantity: parseInt(form.quantity) }]
      };
      await api.post('/orders/', orderPayload);
      setForm({ customer_id: '', product_id: '', quantity: 1 });
      fetchData(); // Refresh all data to update stock levels
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create order. Check stock levels.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Orders</Typography>
      
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>Create New Order</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <TextField select label="Customer" required sx={{ minWidth: 200 }} value={form.customer_id} onChange={e => setForm({...form, customer_id: e.target.value})}>
            {customers.map(c => <MenuItem key={c.id} value={c.id}>{c.full_name}</MenuItem>)}
          </TextField>
          <TextField select label="Product" required sx={{ minWidth: 200 }} value={form.product_id} onChange={e => setForm({...form, product_id: e.target.value})}>
            {products.map(p => <MenuItem key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</MenuItem>)}
          </TextField>
          <TextField label="Quantity" type="number" required inputProps={{ min: "1" }} value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
          <Button type="submit" variant="contained" color="primary" sx={{ height: '56px' }}>Place Order</Button>
        </form>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer ID</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.customer_id}</TableCell>
                <TableCell>${row.total_amount.toFixed(2)}</TableCell>
                <TableCell>{new Date(row.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}