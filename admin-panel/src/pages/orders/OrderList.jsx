import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Chip,
    Stack,
    IconButton,
    TextField,
    InputAdornment,
    alpha,
    Avatar,
    Menu,
    MenuItem,
    Divider,
    Modal,
    Fade,
    Backdrop,
    Grid
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import {
    Search,
    Filter,
    Download,
    MoreVertical,
    Eye,
    Truck,
    CheckCircle,
    XCircle,
    Clock,
    User,
    Mail,
    CreditCard,
    Smartphone,
    Package
} from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const OrderList = () => {
    const { orders, updateOrderStatus } = useApp();
    const { showNotification } = useNotification();
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedOrder(null);
    };

    const handleStatusChange = (id, newStatus) => {
        updateOrderStatus(id, newStatus);
        showNotification(`Order ${id} status updated to ${newStatus}`, 'info');
    };

    const handleBulkShip = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            showNotification('All selected orders have been marked as Shipped', 'success');
        }, 1500);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Placed': return { bg: alpha('#8B0000', 0.1), text: '#8B0000', icon: <Clock size={14} /> };
            case 'Packed': return { bg: alpha('#f59e0b', 0.1), text: '#f59e0b', icon: <Package size={14} /> };
            case 'Shipped': return { bg: alpha('#3b82f6', 0.1), text: '#3b82f6', icon: <Truck size={14} /> };
            case 'Delivered': return { bg: alpha('#10b981', 0.1), text: '#10b981', icon: <CheckCircle size={14} /> };
            case 'Cancelled': return { bg: alpha('#ef4444', 0.1), text: '#ef4444', icon: <XCircle size={14} /> };
            default: return { bg: alpha('#94a3b8', 0.1), text: '#94a3b8' };
        }
    };

    const columns = [
        { field: 'id', headerName: 'Order ID', width: 120, renderCell: (params) => <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}><Typography sx={{ fontWeight: 700 }}>{params.value}</Typography></Box> },
        {
            field: 'customer',
            headerName: 'Customer',
            width: 250,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ height: '100%' }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>
                        {params.row.customer.charAt(0)}
                    </Avatar>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>{params.row.customer}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2, mt: 0.1 }}>{params.row.email}</Typography>
                    </Box>
                </Stack>
            )
        },
        { field: 'date', headerName: 'Date', width: 130 },
        {
            field: 'amount',
            headerName: 'Amount',
            width: 120,
            renderCell: (params) => <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}><Typography variant="body2" fontWeight={600}>₹{params.value}</Typography></Box>
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 150,
            renderCell: (params) => {
                const style = getStatusColor(params.value);
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                        <Chip
                            label={params.value}
                            size="small"
                            icon={style.icon}
                            onClick={() => {
                                const statuses = ['Placed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
                                const nextIndex = (statuses.indexOf(params.value) + 1) % statuses.length;
                                handleStatusChange(params.row.id, statuses[nextIndex]);
                            }}
                            sx={{ bgcolor: style.bg, color: style.text, fontWeight: 700, px: 1 }}
                        />
                    </Box>
                );
            }
        },
        {
            field: 'payment',
            headerName: 'Payment',
            width: 120,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <Typography variant="body2" sx={{
                        color: params.value === 'Paid' ? 'success.main' : 'error.main',
                        fontWeight: 600
                    }}>
                        {params.value}
                    </Typography>
                </Box>
            )
        },
        { field: 'platform', headerName: 'Platform', width: 100 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            sortable: false,
            renderCell: (params) => (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ height: '100%' }}>
                    <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenModal(params.row)}
                    >
                        <Eye size={18} />
                    </IconButton>
                    <IconButton size="small"><MoreVertical size={18} /></IconButton>
                </Stack>
            )
        }
    ];

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Order Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Track, process and manage your customer orders across Web and App.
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
                                showNotification('Orders exported successfully!', 'success');
                            }, 1000);
                        }}
                    >
                        Export Orders
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={() => {
                            setLoading(true);
                            setTimeout(() => {
                                setLoading(false);
                                showNotification('Bulk shipping process initiated!', 'info');
                            }, 1500);
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Bulk Ship'}
                    </Button>
                </Stack>
            </Box>

            <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ p: 2.5, borderBottom: '1px solid rgba(148, 163, 184, 0.1)', display: 'flex', gap: 2, alignItems: 'center' }}>
                    <TextField
                        size="small"
                        placeholder="Search Order ID, Customer, Phone..."
                        sx={{ width: 400 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={18} color="#94a3b8" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button variant="outlined" size="small" startIcon={<Filter size={16} />}>Filters</Button>
                    <Divider orientation="vertical" flexItem />
                    <Stack direction="row" spacing={1}>
                        <Chip label="All" onClick={() => { }} color="primary" sx={{ fontWeight: 600 }} />
                        <Chip label="Pending" onClick={() => { }} variant="outlined" />
                        <Chip label="Processing" onClick={() => { }} variant="outlined" />
                        <Chip label="Completed" onClick={() => { }} variant="outlined" />
                    </Stack>
                </Box>
                <Box sx={{ height: 600, width: '100%' }}>
                    <DataGrid
                        rows={orders}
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

            {/* Order Details Modal */}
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
                        width: { xs: '95%', sm: 650 },
                        borderRadius: 4,
                        boxShadow: 24,
                        p: 0,
                        overflow: 'hidden'
                    }}>
                        {selectedOrder && (
                            <Box>
                                <Box sx={{
                                    p: 3,
                                    bgcolor: alpha('#8B0000', 0.05),
                                    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <Box>
                                        <Typography variant="h5" sx={{ fontWeight: 800 }}>Order Summary</Typography>
                                        <Typography variant="caption" color="text.secondary">ID: {selectedOrder.id}</Typography>
                                    </Box>
                                    <Chip
                                        label={selectedOrder.status}
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            bgcolor: getStatusColor(selectedOrder.status).bg,
                                            color: getStatusColor(selectedOrder.status).text,
                                            px: 1
                                        }}
                                    />
                                </Box>

                                <Box sx={{ p: 3 }}>
                                    <Grid container spacing={4}>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>Customer Info</Typography>
                                            <Stack spacing={2}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <User size={18} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Name:</strong> {selectedOrder.customer}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Mail size={18} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Email:</strong> {selectedOrder.email}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Smartphone size={18} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Source:</strong> {selectedOrder.platform} App</Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>Payment Details</Typography>
                                            <Stack spacing={2}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <CreditCard size={18} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Status:</strong> <span style={{ color: selectedOrder.payment === 'Paid' ? '#10b981' : '#ef4444', fontWeight: 700 }}>{selectedOrder.payment}</span></Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Clock size={18} color="#D4AF37" />
                                                    <Typography variant="body2"><strong>Order Date:</strong> {selectedOrder.date}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <Typography variant="h5" sx={{ fontWeight: 900, color: 'primary.main', mt: 1 }}>₹{selectedOrder.amount.toLocaleString()}</Typography>
                                                </Box>
                                            </Stack>
                                        </Grid>
                                    </Grid>

                                    <Divider sx={{ my: 3 }} />

                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Order Workflow</Typography>
                                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                                        {['Placed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
                                            <Button
                                                key={status}
                                                size="small"
                                                variant={selectedOrder.status === status ? 'contained' : 'outlined'}
                                                onClick={() => {
                                                    handleStatusChange(selectedOrder.id, status);
                                                    setSelectedOrder({ ...selectedOrder, status });
                                                }}
                                                sx={{
                                                    borderRadius: 2,
                                                    fontSize: 12,
                                                    textTransform: 'none',
                                                    fontWeight: 700
                                                }}
                                            >
                                                Mark as {status}
                                            </Button>
                                        ))}
                                    </Stack>
                                </Box>

                                <Box sx={{ p: 2, bgcolor: alpha('#f8fafc', 0.05), textAlign: 'right', borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                    <Button variant="contained" onClick={handleCloseModal} sx={{ fontWeight: 700, px: 4 }}>Done</Button>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Fade>
            </Modal>
        </Box>
    );
};

export default OrderList;
