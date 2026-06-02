import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, CircularProgress } from '@mui/material';
import { api } from '../api';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    api.get('/dashboard/metrics').then(res => setMetrics(res.data)).catch(console.error);
  }, []);

  if (!metrics) return <CircularProgress />;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <Card><CardContent>
          <Typography color="textSecondary" gutterBottom>Total Products</Typography>
          <Typography variant="h4">{metrics.total_products}</Typography>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card><CardContent>
          <Typography color="textSecondary" gutterBottom>Total Customers</Typography>
          <Typography variant="h4">{metrics.total_customers}</Typography>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card><CardContent>
          <Typography color="textSecondary" gutterBottom>Total Orders</Typography>
          <Typography variant="h4">{metrics.total_orders}</Typography>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card><CardContent>
          <Typography color="error" gutterBottom>Low Stock Items</Typography>
          <Typography variant="h4" color="error">{metrics.low_stock_products}</Typography>
        </CardContent></Card>
      </Grid>
    </Grid>
  );
}