
"use client";
import React, { useEffect, useState } from 'react';
import { 
  Container, Grid, Card, CardMedia, CardContent, Typography, 
  Select, MenuItem, FormControl, InputLabel, Box, Pagination, CircularProgress, Button 
} from '@mui/material';
import useProductStore from '@/store/useProductStore';
import { useRouter } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ProductsPage() {
  const { products, categories, total, loading, fetchProducts, fetchByCategory, fetchCategories } = useProductStore();
  const router = useRouter();
  
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');
  const limit = 10;
  
  // Hydration Fix
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchCategories();
    fetchProducts(limit, 0);
  }, []); // dependency array को खाली रखें ताकि बार-बार लोड न हो

  if (!mounted) return null;

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setSelectedCategory(cat);
    setPage(1);
    cat === "" ? fetchProducts(limit, 0) : fetchByCategory(cat);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.push('/dashboard')}>Back</Button>
        <Typography variant="h4">Products Catalog</Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select value={selectedCategory} label="Category" onChange={handleCategoryChange}>
            <MenuItem value="">All Products</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.slug || cat} value={cat.slug || cat}>{cat.name || cat}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ textAlign: 'center', mt: 5 }}><CircularProgress /></Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {products && products.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => router.push(`/dashboard/products/${product.id}`)}>
                  <CardMedia component="img" height="200" image={product.thumbnail} alt={product.title} />
                  <CardContent>
                    <Typography variant="h6">{product.title}</Typography>
                    <Typography variant="body2" color="text.secondary">Price: ${product.price}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Pagination 
              count={Math.ceil(total / limit) || 1} 
              page={page} 
              onChange={(e, v) => { setPage(v); fetchProducts(limit, (v - 1) * limit); }} 
              color="primary" 
            />
          </Box>
        </>
      )}
    </Container>
  );
}