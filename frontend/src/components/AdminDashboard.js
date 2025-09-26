import React, { useEffect, useState } from "react";
import { Box, Typography, Grid, Paper, Button, TextField, Stack } from "@mui/material";

export default function AdminDashboard(){
  const [stats, setStats] = useState({ monthly: [], total_customers: 0, total_revenue_cents: 0 });
  const [productId, setProductId] = useState("");
  const [delta, setDelta] = useState(0);

  useEffect(()=>{
    fetch('/api/auth/me').then(r=>{ if(!r.ok){ window.location.href='/login'; }});
    fetch('/api/admin/stats').then(async (r)=>{
      if(r.ok){ setStats(await r.json()); }
    });
  },[]);

  async function updateStock(){
    const res = await fetch('/api/admin/stock-update',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ product_id: Number(productId), delta: Number(delta) })});
    if(res.ok){ alert('Stock updated'); }
  }

  return (
    <Box sx={{ p:3 }}>
      <Typography variant="h4" sx={{ mb:2 }}>Admin Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p:2 }}>
            <Typography variant="h6">Totals</Typography>
            <Typography>Unique customers: {stats.total_customers}</Typography>
            <Typography>Total revenue: ${(stats.total_revenue_cents/100).toFixed(2)}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p:2 }}>
            <Typography variant="h6" sx={{ mb:1 }}>Monthly sales</Typography>
            {stats.monthly.map((m)=> (
              <Box key={m.month} sx={{ display:'flex', justifyContent:'space-between' }}>
                <span>{new Date(m.month).toLocaleDateString(undefined,{ year:'numeric', month:'short'})}</span>
                <span>${(m.total_cents/100).toFixed(2)} ({m.orders} orders)</span>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p:2, mt:3 }}>
        <Typography variant="h6" sx={{ mb:1 }}>Update stock</Typography>
        <Stack direction={{ xs:'column', sm:'row' }} spacing={2}>
          <TextField label="Product ID" value={productId} onChange={(e)=>setProductId(e.target.value)} />
          <TextField label="Delta (+/-)" type="number" value={delta} onChange={(e)=>setDelta(e.target.value)} />
          <Button variant="contained" onClick={updateStock}>Apply</Button>
        </Stack>
      </Paper>
    </Box>
  );
}


