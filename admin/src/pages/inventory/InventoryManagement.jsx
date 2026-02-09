import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    Stack,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Tooltip,
    alpha
} from '@mui/material';
import {
    Search,
    Edit,
    AlertTriangle,
    Package,
    TrendingDown,
    TrendingUp
} from 'lucide-react';

const InventoryManagement = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [editDialog, setEditDialog] = useState({ open: false, product: null });
    const [newStock, setNewStock] = useState('');

    // Mock data
    const products = [
        { id: 1, name: 'Cotton Saree - Red', sku: 'CS-RED-001', stock: 15, minStock: 10, price: 1500, status: 'in_stock' },
        { id: 2, name: 'Silk Fabric - Blue', sku: 'SF-BLU-002', stock: 5, minStock: 10, price: 2500, status: 'low_stock' },
        { id: 3, name: 'Designer Kurti', sku: 'DK-GRN-003', stock: 0, minStock: 5, price: 1200, status: 'out_of_stock' },
        { id: 4, name: 'Embroidered Dupatta', sku: 'ED-GOL-004', stock: 25, minStock: 15, price: 800, status: 'in_stock' },
        { id: 5, name: 'Printed Lehenga', sku: 'PL-PNK-005', stock: 8, minStock: 10, price: 3500, status: 'low_stock' },
    ];

    const getStockStatus = (product) => {
        if (product.stock === 0) return { label: 'Out of Stock', color: '#ef4444' };
        if (product.stock < product.minStock) return { label: 'Low Stock', color: '#f59e0b' };
        return { label: 'In Stock', color: '#10b981' };
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleUpdateStock = () => {
        console.log(`Updating stock for ${editDialog.product.name} to ${newStock}`);
        setEditDialog({ open: false, product: null });
        setNewStock('');
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Inventory Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Monitor and update product stock levels
                </Typography>
            </Box>

            {/* Stock Alerts */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2, border: '2px solid', borderColor: alpha('#ef4444', 0.2) }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: alpha('#ef4444', 0.1) }}>
                            <AlertTriangle size={24} color="#ef4444" />
                        </Box>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>
                                {products.filter(p => p.stock === 0).length}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">Out of Stock</Typography>
                        </Box>
                    </Stack>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2, border: '2px solid', borderColor: alpha('#f59e0b', 0.2) }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: alpha('#f59e0b', 0.1) }}>
                            <TrendingDown size={24} color="#f59e0b" />
                        </Box>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>
                                {products.filter(p => p.stock > 0 && p.stock < p.minStock).length}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">Low Stock Items</Typography>
                        </Box>
                    </Stack>
                </Paper>
            </Stack>

            {/* Search */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search products by name or SKU..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={20} />
                            </InputAdornment>
                        ),
                    }}
                />
            </Paper>

            {/* Products Table */}
            <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ bgcolor: alpha('#8B0000', 0.05) }}>
                            <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>SKU</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Current Stock</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Min Stock</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredProducts.map((product) => {
                            const status = getStockStatus(product);
                            return (
                                <TableRow
                                    key={product.id}
                                    sx={{
                                        '&:hover': { bgcolor: alpha('#8B0000', 0.02) },
                                        transition: 'background-color 0.2s'
                                    }}
                                >
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {product.name}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            {product.sku}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700, color: status.color }}>
                                            {product.stock}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{product.minStock}</TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            ₹{product.price.toLocaleString()}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={status.label}
                                            size="small"
                                            sx={{
                                                bgcolor: alpha(status.color, 0.1),
                                                color: status.color,
                                                fontWeight: 700,
                                                fontSize: '0.75rem'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Tooltip title="Update Stock">
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => {
                                                    setEditDialog({ open: true, product });
                                                    setNewStock(product.stock.toString());
                                                }}
                                            >
                                                <Edit size={18} />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Update Stock Dialog */}
            <Dialog open={editDialog.open} onClose={() => setEditDialog({ open: false, product: null })}>
                <DialogTitle>Update Stock</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {editDialog.product?.name}
                    </Typography>
                    <TextField
                        fullWidth
                        label="New Stock Quantity"
                        type="number"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        sx={{ mt: 1 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditDialog({ open: false, product: null })}>Cancel</Button>
                    <Button variant="contained" onClick={handleUpdateStock}>Update</Button>
                </DialogActions>
            </Dialog>

            {/* Restrictions Note */}
            <Paper sx={{ p: 2, mt: 3, bgcolor: alpha('#D4AF37', 0.1), borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    <strong>Note:</strong> You can update stock levels and product descriptions.
                    Price changes and product deletion require Super Admin approval.
                </Typography>
            </Paper>
        </Box>
    );
};

export default InventoryManagement;
