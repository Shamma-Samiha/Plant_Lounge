import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Grid, Card, CardContent, CardMedia, Typography, CardActions, Button, Box, ToggleButtonGroup, ToggleButton } from "@mui/material";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const [category, setCategory] = useState(null);

  function changeCategory(e, value) {
    if (!value) return;
    setCategory(value);
    const url = value === 'all' ? '/api/products' : `/api/categories/${value}/products`;
    fetch(url)
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }

  return (
    <>
    <Box sx={{
      background: {
        xs: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
      },
      py: 6,
      textAlign: "center",
      color: "white",
      position: "relative",
      overflow: "hidden",
    }}>
      <Box
        component="img"
        src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop"
        alt="Plant shop interior"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.3,
          zIndex: 0,
        }}
      />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>Find your next plant at Leaf Lounge</Typography>
        <Typography sx={{ opacity: 0.9 }}>Cactus, succulents, flowers, indoor & outdoor</Typography>
      </Box>
    </Box>

    <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
      <ToggleButtonGroup exclusive value={category || 'all'} onChange={changeCategory} size="small">
        <ToggleButton value="all">All</ToggleButton>
        {categories.map((c) => (
          <ToggleButton key={c.id} value={c.slug}>{c.name}</ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>

    <Grid container spacing={3} sx={{ p: 3 }}>
      {products.length === 0 && (
        <Grid item xs={12}>
          <Typography variant="h5">No products yet. Seeding data or add products in admin.</Typography>
        </Grid>
      )}
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
          <Card>
            {p.images && p.images.length > 0 ? (
              <CardMedia component="img" height="180" image={p.images[0].url} alt={p.images[0].alt || p.name} />
            ) : (p.image_url ? (
              <CardMedia component="img" height="180" image={p.image_url} alt={p.name} />
            ) : null)}
            <CardContent>
              <Typography variant="h6">{p.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {(p.price_cents / 100).toFixed(2)} USD
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {p.short_description}
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" component={Link} to={`/product/${p.slug}`}>View</Button>
              <Button size="small" component={Link} to={`/cart?add=${p.id}`}>Add to Cart</Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
    </>
  );
}


