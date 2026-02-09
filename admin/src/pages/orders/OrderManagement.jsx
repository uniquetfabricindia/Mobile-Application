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
    Button,
    TextField,
    InputAdornment,
    Stack,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Tooltip,
    alpha
} from '@mui/material';
import {
    Search,
    Eye,
    Truck,
    Package,
    CheckCircle,
    XCircle,
    Printer,
    FileText
} from 'lucide-react';

const OrderManagement = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Mock data - Replace with API call
    const orders = [
        {
            id: 'ORD-1234',
            customer: 'Rajesh Kumar',
            date: '2026-02-08',
            items: 3,
            total: 4500,
            status: 'pending',
            paymentStatus: 'paid'
        },
        {
            id: 'ORD-1235',
            customer: 'Priya Sharma',
            date: '2026-02-08',
            items: 2,
            total: 3200,
            status: 'processing',
            paymentStatus: 'paid'
        },
        {
            id: 'ORD-1236',
            customer: 'Amit Patel',
            date: '2026-02-07',
            items: 5,
            total: 7800,
            status: 'shipped',
            paymentStatus: 'paid',
            tracking: 'TRK123456789'
        },
        {
            id: 'ORD-1237',
            customer: 'Sneha Reddy',
            date: '2026-02-07',
            items: 1,
            total: 1500,
            status: 'delivered',
            paymentStatus: 'paid'
        },
    ];

    const getStatusColor = (status) => {
        const colors = {
            pending: '#f59e0b',
            processing: '#3b82f6',
            shipped: '#8b5cf6',
            delivered: '#10b981',
            cancelled: '#ef4444'
        };
        return colors[status] || '#64748b';
    };

    const getStatusLabel = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleUpdateStatus = (orderId, newStatus) => {
        // API call to update status
        console.log(`Updating order ${orderId} to ${newStatus}`);
        // Show success notification
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Order Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    View and process customer orders
                </Typography>
            </Box>

            {/* Filters */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                        placeholder="Search orders..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={20} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ flexGrow: 1 }}
                    />
                    <FormControl sx={{ minWidth: 200 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={statusFilter}
                            label="Status"
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <MenuItem value="all">All Orders</MenuItem>
                            <MenuItem value="pending">Pending</MenuItem>
                            <MenuItem value="processing">Processing</MenuItem>
                            <MenuItem value="shipped">Shipped</MenuItem>
                            <MenuItem value="delivered">Delivered</MenuItem>
                        </Select>
                    </FormControl>
                </Stack>
            </Paper>

            {/* Orders Table */}
            <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ bgcolor: alpha('#8B0000', 0.05) }}>
                            <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Items</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Total</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredOrders.map((order) => (
                            <TableRow
                                key={order.id}
                                sx={{
                                    '&:hover': { bgcolor: alpha('#8B0000', 0.02) },
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        {order.id}
                                    </Typography>
                                </TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {new Date(order.date).toLocaleDateString()}
                                    </Typography>
                                </TableCell>
                                <TableCell>{order.items}</TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        ₹{order.total.toLocaleString()}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(order.status)}
                                        size="small"
                                        sx={{
                                            bgcolor: alpha(getStatusColor(order.status), 0.1),
                                            color: getStatusColor(order.status),
                                            fontWeight: 700,
                                            fontSize: '0.75rem'
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Stack direction="row" spacing={1}>
                                        <Tooltip title="View Details">
                                            <IconButton size="small" color="primary">
                                                <Eye size={18} />
                                            </IconButton>
                                        </Tooltip>
                                        {order.status === 'pending' && (
                                            <Tooltip title="Mark as Processing">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleUpdateStatus(order.id, 'processing')}
                                                    sx={{ color: '#3b82f6' }}
                                                >
                                                    <Package size={18} />
                                                </IconButton>
                                            </Tooltip>
                                        )}
                                        {order.status === 'processing' && (
                                            <Tooltip title="Mark as Shipped">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleUpdateStatus(order.id, 'shipped')}
                                                    sx={{ color: '#8b5cf6' }}
                                                >
                                                    <Truck size={18} />
                                                </IconButton>
                                            </Tooltip>
                                        )}
                                        <Tooltip title="Print Invoice">
                                            <IconButton size="small">
                                                <Printer size={18} />
                                            </IconButton>
                                        </Tooltip>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Note about restrictions */}
            <Paper sx={{ p: 2, mt: 3, bgcolor: alpha('#D4AF37', 0.1), borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    <strong>Note:</strong> Order cancellations and refunds require Super Admin approval.
                    Contact your Super Admin for these actions.
                </Typography>
            </Paper>
        </Box>
    );
};

export default OrderManagement;
