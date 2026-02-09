import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    MenuItem,
    Stack,
    Alert
} from '@mui/material';
import { Package, Archive, ArchiveRestore, Edit, Search } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const ProductManagement = () => {
    const { hasPermission } = usePermissions();
    const [products, setProducts] = useState([
        { id: 1, name: 'Premium Cotton Saree', sku: 'CS-001', price: 2499, stock: 45, category: 'Sarees', status: 'active' },
        { id: 2, name: 'Silk Fabric Roll', sku: 'SF-002', price: 1899, stock: 12, category: 'Fabrics', status: 'active' },
        { id: 3, name: 'Designer Kurta Set', sku: 'DK-003', price: 3299, stock: 8, category: 'Kurtas', status: 'active' },
        { id: 4, name: 'Vintage Dress Material', sku: 'VD-004', price: 1599, stock: 0, category: 'Dress Materials', status: 'archived' },
    ]);
    const [openDialog, setOpenDialog] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleArchive = (product) => {
        setProducts(products.map(p =>
            p.id === product.id ? { ...p, status: 'archived' } : p
        ));
        auditLogger.log('ARCHIVE', 'Product', product.id, { name: product.name });
    };

    const handleUnarchive = (product) => {
        setProducts(products.map(p =>
            p.id === product.id ? { ...p, status: 'active' } : p
        ));
        auditLogger.log('UNARCHIVE', 'Product', product.id, { name: product.name });
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setOpenDialog(true);
    };

    const handleSave = () => {
        if (editProduct.id) {
            setProducts(products.map(p => p.id === editProduct.id ? editProduct : p));
            auditLogger.log('UPDATE', 'Product', editProduct.id, editProduct);
        } else {
            const newProduct = { ...editProduct, id: Date.now(), status: 'active' };
            setProducts([...products, newProduct]);
            auditLogger.log('CREATE', 'Product', newProduct.id, newProduct);
        }
        setOpenDialog(false);
        setEditProduct(null);
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    Product Management
                </Typography>
                {hasPermission('PRODUCTS_CREATE') && (
                    <Button
                        variant="contained"
                        startIcon={<Package size={20} />}
                        onClick={() => {
                            setEditProduct({ name: '', sku: '', price: '', stock: '', category: '' });
                            setOpenDialog(true);
                        }}
                    >
                        Add Product
                    </Button>
                )}
            </Stack>

            <Alert severity="info" sx={{ mb: 3 }}>
                <strong>Admin Restriction:</strong> You can only archive products, not permanently delete them.
            </Alert>

            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <TextField
                    fullWidth
                    placeholder="Search products by name or SKU..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: <Search size={20} style={{ marginRight: 8 }} />
                    }}
                    sx={{ mb: 3 }}
                />

                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>SKU</strong></TableCell>
                                <TableCell><strong>Product Name</strong></TableCell>
                                <TableCell><strong>Category</strong></TableCell>
                                <TableCell><strong>Price</strong></TableCell>
                                <TableCell><strong>Stock</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.sku}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.category}</TableCell>
                                    <TableCell>₹{product.price.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={product.stock}
                                            color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={product.status}
                                            color={product.status === 'active' ? 'success' : 'default'}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} justifyContent="center">
                                            {hasPermission('PRODUCTS_EDIT') && (
                                                <IconButton size="small" onClick={() => handleEdit(product)}>
                                                    <Edit size={18} />
                                                </IconButton>
                                            )}
                                            {hasPermission('PRODUCTS_ARCHIVE') && (
                                                product.status === 'active' ? (
                                                    <IconButton size="small" onClick={() => handleArchive(product)} color="warning">
                                                        <Archive size={18} />
                                                    </IconButton>
                                                ) : (
                                                    <IconButton size="small" onClick={() => handleUnarchive(product)} color="success">
                                                        <ArchiveRestore size={18} />
                                                    </IconButton>
                                                )
                                            )}
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Edit/Create Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editProduct?.id ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Product Name"
                                value={editProduct?.name || ''}
                                onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="SKU"
                                value={editProduct?.sku || ''}
                                onChange={(e) => setEditProduct({ ...editProduct, sku: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="Category"
                                value={editProduct?.category || ''}
                                onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                            >
                                <MenuItem value="Sarees">Sarees</MenuItem>
                                <MenuItem value="Fabrics">Fabrics</MenuItem>
                                <MenuItem value="Kurtas">Kurtas</MenuItem>
                                <MenuItem value="Dress Materials">Dress Materials</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Price (₹)"
                                type="number"
                                value={editProduct?.price || ''}
                                onChange={(e) => setEditProduct({ ...editProduct, price: parseFloat(e.target.value) })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Stock Quantity"
                                type="number"
                                value={editProduct?.stock || ''}
                                onChange={(e) => setEditProduct({ ...editProduct, stock: parseInt(e.target.value) })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ProductManagement;
