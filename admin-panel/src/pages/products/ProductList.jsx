import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Chip,
    Avatar,
    Stack,
    IconButton,
    TextField,
    InputAdornment,
    alpha,
    Modal,
    Fade,
    Backdrop,
    Grid,
    Divider
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import {
    Plus,
    Search,
    MoreHorizontal,
    Edit,
    Trash2,
    Eye,
    Download,
    Upload as UploadIcon,
    Calendar,
    Tag,
    Package as PackageIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const ProductList = () => {
    const navigate = useNavigate();
    const { products, deleteProduct, updateProduct } = useApp();
    const { showNotification } = useNotification();
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newStock, setNewStock] = useState('');

    const handleOpenModal = (product) => {
        setSelectedProduct(product);
        setNewStock(product.stock.toString());
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    const handleUpdateStock = () => {
        const stockNum = parseInt(newStock);
        if (isNaN(stockNum) || stockNum < 0) {
            showNotification('Please enter a valid stock number', 'warning');
            return;
        }

        updateProduct(selectedProduct.id, { stock: stockNum });
        showNotification(`Stock for "${selectedProduct.name}" updated to ${stockNum}`, 'success');
        handleCloseModal();
    };

    const handleDelete = (id, name) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            deleteProduct(id);
            showNotification(`Product "${name}" deleted successfully`, 'error');
        }
    };

    const handleBulkExport = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            showNotification('Product list exported to CSV successfully', 'success');
        }, 1500);
    };

    const columns = [
        {
            field: 'product',
            headerName: 'Product',
            width: 300,
            renderCell: (params) => (
                <Stack direction="row" spacing={2} alignItems="center" sx={{ height: '100%' }}>
                    <Avatar
                        variant="rounded"
                        src={params.row.image}
                        sx={{ width: 45, height: 45, bgcolor: 'background.default' }}
                    />
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>{params.row.name}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.2, mt: 0.1 }}>{params.row.sku}</Typography>
                    </Box>
                </Stack>
            )
        },
        { field: 'category', headerName: 'Category', width: 150 },
        {
            field: 'price',
            headerName: 'Price',
            width: 150,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>₹{params.row.price}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', textDecoration: 'line-through', lineHeight: 1.2, mt: 0.1 }}>
                        ₹{params.row.mrp}
                    </Typography>
                </Box>
            )
        },
        {
            field: 'stock',
            headerName: 'Stock',
            width: 120,
            renderCell: (params) => (
                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <Typography variant="body2" sx={{
                        fontWeight: 700,
                        color: params.row.stock === 0 ? 'error.main' : params.row.stock < 10 ? 'warning.main' : 'success.main'
                    }}>
                        {params.row.stock === 0 ? 'Out of Stock' : `${params.row.stock} Units`}
                    </Typography>
                </Box>
            )
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 130,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <Chip
                        label={params.row.status}
                        size="small"
                        sx={{
                            fontWeight: 600,
                            bgcolor: params.row.status === 'Published' ? alpha('#10b981', 0.1) : alpha('#94a3b8', 0.1),
                            color: params.row.status === 'Published' ? '#10b981' : '#94a3b8',
                        }}
                    />
                </Box>
            )
        },
        {
            field: 'tags',
            headerName: 'Tags',
            width: 200,
            renderCell: (params) => (
                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ height: '100%' }}>
                    {params.row.tags.map(tag => (
                        <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: 10, height: 20 }}
                        />
                    ))}
                </Stack>
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            sortable: false,
            renderCell: (params) => (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ height: '100%' }}>
                    <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/products/edit/${params.row.id}`)}
                    >
                        <Edit size={16} />
                    </IconButton>
                    <IconButton
                        size="small"
                        color="info"
                        onClick={() => handleOpenModal(params.row)}
                    >
                        <Eye size={16} />
                    </IconButton>
                    <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(params.row.id, params.row.name)}
                    >
                        <Trash2 size={16} />
                    </IconButton>
                </Stack>
            )
        }
    ];

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Products
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Manage your store inventory and variants.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<Download size={18} />}
                        onClick={() => {
                            setLoading(true);
                            setTimeout(() => {
                                setLoading(false);
                                showNotification('Products exported successfully!', 'success');
                            }, 1000);
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Exporting...' : 'Bulk Export'}
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Plus size={18} />}
                        onClick={() => navigate('/products/new')}
                        sx={{ boxShadow: '0 4px 14px 0 rgba(139, 0, 0, 0.3)' }}
                    >
                        Add Product
                    </Button>
                </Stack>
            </Box>

            <Paper sx={{ p: 0, borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ p: 2, borderBottom: '1px solid rgba(148, 163, 184, 0.1)', display: 'flex', gap: 2 }}>
                    <TextField
                        size="small"
                        placeholder="Search products, SKU, category..."
                        sx={{ width: 400 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={18} color="#94a3b8" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button variant="text" color="inherit">Filters</Button>
                </Box>
                <Box sx={{ height: 650, width: '100%' }}>
                    <DataGrid
                        rows={products}
                        columns={columns}
                        pageSize={pageSize}
                        onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                        rowsPerPageOptions={[5, 10, 20]}
                        checkboxSelection
                        disableSelectionOnClick
                        sx={{
                            border: 'none',
                            '& .MuiDataGrid-cell:focus': { outline: 'none' },
                            '& .MuiDataGrid-columnHeaders': {
                                bgcolor: 'background.default',
                                borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                            },
                        }}
                    />
                </Box>
            </Paper>

            {/* Product Details Modal */}
            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                closeAfterTransition
                BackdropComponent={Backdrop}
                BackdropProps={{ timeout: 500 }}
            >
                <Fade in={isModalOpen}>
                    <Paper sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: { xs: '90%', sm: 600 },
                        borderRadius: 4,
                        boxShadow: 24,
                        p: 0,
                        overflow: 'hidden'
                    }}>
                        {selectedProduct && (
                            <Box>
                                <Box sx={{
                                    p: 3,
                                    bgcolor: alpha('#8B0000', 0.05),
                                    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Product Details</Typography>
                                    <Chip
                                        label={selectedProduct.status}
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            bgcolor: selectedProduct.status === 'Published' ? 'success.main' : 'error.main',
                                            color: 'white'
                                        }}
                                    />
                                </Box>

                                <Box sx={{ p: 3 }}>
                                    <Grid container spacing={3}>
                                        <Grid item xs={12} sm={4}>
                                            <Avatar
                                                variant="rounded"
                                                src={selectedProduct.image}
                                                sx={{ width: '100%', height: 160, borderRadius: 3 }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={8}>
                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>{selectedProduct.name}</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{selectedProduct.category}</Typography>

                                            <Stack spacing={1.5}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Tag size={16} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>SKU:</strong> {selectedProduct.sku}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Calendar size={16} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Added on:</strong> {selectedProduct.createdAt}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <PackageIcon size={16} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Current Stock:</strong> {selectedProduct.stock} Units</Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                    </Grid>

                                    <Divider sx={{ my: 3 }} />

                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Update Inventory</Typography>
                                    <Grid container spacing={2} alignItems="center">
                                        <Grid item xs={12} sm={8}>
                                            <TextField
                                                fullWidth
                                                label="Add/Adjust Stock"
                                                type="number"
                                                size="small"
                                                value={newStock}
                                                onChange={(e) => setNewStock(e.target.value)}
                                                placeholder="Enter new stock count"
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={4}>
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                onClick={handleUpdateStock}
                                                sx={{ py: 1 }}
                                            >
                                                Save Changes
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </Box>

                                <Box sx={{ p: 2, bgcolor: alpha('#f8fafc', 0.05), textAlign: 'right', borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                    <Button onClick={handleCloseModal} sx={{ fontWeight: 700 }}>Close</Button>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Fade>
            </Modal>
        </Box>
    );
};

export default ProductList;
