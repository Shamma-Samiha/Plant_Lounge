import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Box, Typography, List, ListItem, ListItemText, IconButton, Button, Stack } from "@mui/material";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function CartPage() {
  const query = useQuery();
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : {};
    } catch (_e) {
      return {};
    }
  });

  useEffect(() => {
    const addId = query.get("add");
    if (addId) {
      setCart((prev) => {
        const next = { ...prev };
        next[addId] = (next[addId] || 0) + 1;
        localStorage.setItem("cart", JSON.stringify(next));
        return next;
      });
    }
  }, [query]);

  const [products, setProducts] = useState([]);
  useEffect(() => {
    // Require login for cart
    fetch('/api/auth/me').then((r)=>{ if(!r.ok){ window.location.href='/login'; }});
    const ids = Object.keys(cart);
    if (!ids.length) { setProducts([]); return; }
    fetch("/api/products")
      .then((r) => r.json())
      .then((all) => setProducts(all.filter((p) => ids.includes(String(p.id)))))
      .catch(() => setProducts([]));
  }, [cart]);

  const total = products.reduce((sum, p) => sum + p.price_cents * (cart[p.id] || 0), 0);

  function remove(id) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  }

  async function checkout() {
    const items = products.map((p) => ({ product: p.id, quantity: cart[p.id], unit_price_cents: p.price_cents }));
    const payload = {
      customer_name: "Guest",
      customer_email: "guest@example.com",
      shipping_address: "TBD",
      items,
    };
    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (res.ok) {
      localStorage.removeItem("cart");
      setCart({});
      alert("Order placed!");
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Your Cart</Typography>
      {!products.length ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          <List>
            {products.map((p) => (
              <ListItem key={p.id} secondaryAction={
                <IconButton edge="end" aria-label="remove" onClick={() => remove(p.id)}>✕</IconButton>
              }>
                <ListItemText primary={`${p.name} × ${cart[p.id]}`} secondary={`$${(p.price_cents/100).toFixed(2)} each`} />
              </ListItem>
            ))}
          </List>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
            <Typography variant="h6">Total: ${(total/100).toFixed(2)}</Typography>
            <Button variant="contained" onClick={checkout}>Checkout</Button>
          </Stack>
        </>
      )}
    </Box>
  );
}


