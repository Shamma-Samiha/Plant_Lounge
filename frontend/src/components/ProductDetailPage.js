import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Typography, Button, Stack, Grid, CardMedia } from "@mui/material";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then(setProduct)
      .catch(() => setProduct(null));
  }, [slug]);

  if (!product) return <Box sx={{ p: 3 }}>Loading...</Box>;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 1 }}>{product.name}</Typography>
      <Typography variant="subtitle1" sx={{ mb: 2 }}>{(product.price_cents / 100).toFixed(2)} USD</Typography>
      <Grid container spacing={2}>
        {product.images && product.images.length > 0 ? (
          product.images.slice(0, 8).map((img, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <CardMedia component="img" image={img.url} alt={img.alt || product.name} sx={{ borderRadius: 1 }} />
            </Grid>
          ))
        ) : (
          product.image_url ? (
            <Grid item xs={12}><img src={product.image_url} alt={product.name} style={{ maxWidth: 420 }} /></Grid>
          ) : null
        )}
      </Grid>
      <Typography sx={{ mt: 2 }}>{product.description}</Typography>
      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button variant="contained" component={Link} to={`/cart?add=${product.id}`}>Add to Cart</Button>
        <Button component={Link} to="/">Back to Catalog</Button>
      </Stack>
    </Box>
  );
}


