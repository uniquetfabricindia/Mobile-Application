import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Grid,
    TextField,
    MenuItem,
    Stack,
    Divider,
    IconButton,
    Chip,
    Switch,
    FormControlLabel,
    InputAdornment,
    CircularProgress,
    alpha
} from '@mui/material';
import {
    ArrowLeft,
    Save,
    X,
    Plus,
    Upload as UploadIcon,
    Image as ImageIcon,
    Trash2
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { useEffect } from 'react';

const categories = ['All', 'Men Fashion', 'Women Fashion', 'Kids', 'Accessories', 'Summer Collection'];
const fabrics = ['All', 'Cotton', 'Linen', 'Silk', 'Denim', 'Polyester'];
const sizes = ['All', 'S', 'M', 'L', 'XL', 'XXL'];
const colors = ['All', 'Red', 'Blue', 'Black', 'White', 'Green', 'Navy'];

const ProductForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);
    const { products, addProduct, updateProduct } = useApp();
    const { showNotification } = useNotification();
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Men Fashion');
    const [price, setPrice] = useState('');
    const [mrp, setMrp] = useState('');
    const [variants, setVariants] = useState([{ id: 1, size: 'M', color: 'Black', fabric: 'Cotton', price: 0, stock: 0, sku: '' }]);

    useEffect(() => {
        if (isEditMode && products.length > 0) {
            const product = products.find(p => p.id === Number(id));
            if (product) {
                setName(product.name);
                setCategory(product.category);
                setPrice(product.price.toString());
                setMrp(product.mrp.toString());
                // For simplicity, we'll keep the single variant mock or extend it if needed
                setVariants([{ id: 1, size: 'M', color: 'Black', fabric: 'Cotton', price: product.price, stock: product.stock, sku: product.sku }]);
            }
        }
    }, [id, products, isEditMode]);

    const addVariant = () => {
        setVariants([...variants, { id: Date.now(), size: 'M', color: 'Black', fabric: 'Cotton', price: 0, stock: 0, sku: '' }]);
    };

    const removeVariant = (id) => {
        setVariants(variants.filter(v => v.id !== id));
    };

    const handlePublish = (status = 'Published') => {
        if (!name) {
            showNotification('Product Name is required', 'warning');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            if (isEditMode) {
                const updates = {
                    name,
                    category,
                    price: Number(price) || 0,
                    mrp: Number(mrp) || 0,
                    stock: variants.reduce((acc, v) => acc + (Number(v.stock) || 0), 0),
                    status,
                    sku: variants[0]?.sku || `UT-PROD-${id}`
                };
                updateProduct(Number(id), updates);
                setLoading(false);
                showNotification(`Product "${name}" updated successfully!`, 'success');
                navigate('/products');
            } else {
                const newProduct = {
                    id: Date.now(),
                    name,
                    category,
                    price: Number(price) || 0,
                    mrp: Number(mrp) || 0,
                    stock: variants.reduce((acc, v) => acc + (Number(v.stock) || 0), 0),
                    status,
                    sku: variants[0]?.sku || `UT-PROD-${Date.now().toString().slice(-4)}`,
                    tags: ['New Arrival'],
                    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=100&q=80'
                };
                addProduct(newProduct);
                setLoading(false);
                showNotification(`Product "${name}" ${status === 'Published' ? 'published' : 'saved as draft'} successfully!`, 'success');
                navigate('/products');
            }
        }, 1200);
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <IconButton onClick={() => navigate('/products')} size="small">
                        <ArrowLeft size={20} />
                    </IconButton>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                            {isEditMode ? 'Edit Product' : 'Add New Product'}
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                            Fill in the details to create a new product and its variants.
                        </Typography>
                    </Box>
                </Stack>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        onClick={() => handlePublish('Draft')}
                        disabled={loading}
                    >
                        Save as Draft
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={loading ? <CircularProgress size={18} /> : <Save size={18} />}
                        onClick={() => handlePublish('Published')}
                        disabled={loading}
                        sx={{ boxShadow: '0 4px 14px 0 rgba(139, 0, 0, 0.3)' }}
                    >
                        {loading ? 'Processing...' : (isEditMode ? 'Update Product' : 'Publish Product')}
                    </Button>
                </Stack>
            </Box>

            <Grid container spacing={4}>
                {/* Left Column: Basic Info */}
                <Grid item xs={12} lg={8}>
                    <Stack spacing={4}>
                        {/* General Information */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>General Information</Typography>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Product Name"
                                        placeholder="e.g. Pure Cotton Polo T-Shirt"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Description"
                                        multiline
                                        rows={4}
                                        placeholder="Describe the product features, fabric feel, etc."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </Grid>
                            </Grid>
                        </Paper>

                        {/* Product Variants */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Variants & Inventory</Typography>
                                <Button startIcon={<Plus size={18} />} onClick={addVariant}>Add Variant</Button>
                            </Box>

                            <Stack spacing={2}>
                                {variants.map((variant, index) => (
                                    <Box
                                        key={variant.id}
                                        sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            border: '1px solid rgba(148, 163, 184, 0.1)',
                                            bgcolor: alpha('#f8fafc', 0.02)
                                        }}
                                    >
                                        <Grid container spacing={2} alignItems="center">
                                            <Grid item xs={12} sm={2}>
                                                <TextField select fullWidth size="small" label="Size" defaultValue={variant.size}>
                                                    {sizes.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                                                </TextField>
                                            </Grid>
                                            <Grid item xs={12} sm={2}>
                                                <TextField select fullWidth size="small" label="Color" defaultValue={variant.color}>
                                                    {colors.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                                                </TextField>
                                            </Grid>
                                            <Grid item xs={12} sm={2}>
                                                <TextField select fullWidth size="small" label="Fabric" defaultValue={variant.fabric}>
                                                    {fabrics.map(f => <MenuItem key={f} value={f}>{f}</MenuItem>)}
                                                </TextField>
                                            </Grid>
                                            <Grid item xs={12} sm={2}>
                                                <TextField fullWidth size="small" label="Stock" type="number" placeholder="0" />
                                            </Grid>
                                            <Grid item xs={12} sm={3}>
                                                <TextField fullWidth size="small" label="SKU" placeholder="UT-XX-000" />
                                            </Grid>
                                            <Grid item xs={12} sm={1}>
                                                <IconButton color="error" size="small" onClick={() => removeVariant(variant.id)}>
                                                    <Trash2 size={16} />
                                                </IconButton>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>

                        {/* SEO Settings */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>SEO Settings</Typography>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <TextField fullWidth label="Meta Title" />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField fullWidth label="Meta Description" multiline rows={2} />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="URL Slug"
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start">uniquet.in/product/</InputAdornment>,
                                        }}
                                    />
                                </Grid>
                            </Grid>
                        </Paper>
                    </Stack>
                </Grid>

                {/* Right Column: Media & Organization */}
                <Grid item xs={12} lg={4}>
                    <Stack spacing={4}>
                        {/* Product Images */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Product Images</Typography>
                            <Box
                                sx={{
                                    border: '2px dashed rgba(148, 163, 184, 0.2)',
                                    borderRadius: 3,
                                    p: 4,
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    '&:hover': { bgcolor: alpha('#8B0000', 0.05), borderColor: 'primary.main' }
                                }}
                            >
                                <UploadIcon size={32} color="#8B0000" style={{ marginBottom: 12 }} />
                                <Typography variant="body2" fontWeight={600}>Click to upload or drag & drop</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                    PNG, JPG or JPEG (Max. 2MB)
                                </Typography>
                            </Box>
                            <Grid container spacing={1} sx={{ mt: 2 }}>
                                {[1, 2, 3].map((n) => (
                                    <Grid item xs={4} key={n}>
                                        <Box sx={{
                                            aspectRatio: '1/1',
                                            borderRadius: 2,
                                            bgcolor: alpha('#f8fafc', 0.05),
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: '1px solid rgba(148, 163, 184, 0.1)'
                                        }}>
                                            <ImageIcon size={20} color="#94a3b8" />
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Paper>

                        {/* Pricing */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Pricing</Typography>
                            <Stack spacing={3}>
                                <TextField
                                    fullWidth
                                    label="MRP (Tax Incl.)"
                                    value={mrp}
                                    onChange={(e) => setMrp(e.target.value)}
                                    InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
                                />
                                <TextField
                                    fullWidth
                                    label="Selling Price"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
                                />
                                <TextField
                                    fullWidth
                                    label="Discount Percentage"
                                    InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
                                />
                            </Stack>
                        </Paper>

                        {/* Organization */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Organization</Typography>
                            <Stack spacing={3}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                                </TextField>
                                <Box>
                                    <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 600 }}>Product Tags</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {['Trending', 'Bestseller', 'New Arrival', 'Eco-friendly'].map(tag => (
                                            <Chip key={tag} label={tag} onClick={() => { }} variant="outlined" sx={{ borderRadius: 1.5 }} />
                                        ))}
                                    </Box>
                                </Box>
                                <FormControlLabel
                                    control={<Switch defaultChecked color="primary" />}
                                    label="Track Inventory"
                                />
                                <FormControlLabel
                                    control={<Switch color="primary" />}
                                    label="Feature on Homepage"
                                />
                            </Stack>
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProductForm;
