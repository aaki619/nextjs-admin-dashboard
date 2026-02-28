"use client";
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Container, Grid, Typography, Button, Box, Card, CardMedia, Rating, Chip } from '@mui/material';
import { getSingleProduct } from '@/services/api';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getSingleProduct(id).then(setProduct).catch(console.error);
  }, [id]);

  if (!product) return <Typography sx={{ p: 5 }}>Loading Product...</Typography>;

  return (
    <Container sx={{ mt: 5 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => router.back()} sx={{ mb: 2 }}>
        Back to Products
      </Button>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia component="img" image={product.thumbnail} alt={product.title} />
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h3" gutterBottom>{product.title}</Typography>
          <Chip label={product.category} color="primary" sx={{ mb: 2 }} />
          <Typography variant="h4" color="green" gutterBottom>${product.price}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating} readOnly precision={0.5} />
            <Typography sx={{ ml: 1 }}>({product.rating})</Typography>
          </Box>
          <Typography variant="body1" paragraph>{product.description}</Typography>
          <Typography variant="subtitle1"><b>Brand:</b> {product.brand}</Typography>
          <Typography variant="subtitle1"><b>Stock:</b> {product.stock} units available</Typography>
        </Grid>
      </Grid>
    </Container>
  );
}