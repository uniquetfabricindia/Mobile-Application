import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Button,
    Stack,
    IconButton,
    Chip,
    TextField,
    alpha,
    Divider
} from '@mui/material';
import { TicketPercent, Plus, Edit, Trash2, Calendar, Users, ShoppingBag } from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const CouponManagement = () => {
    const { coupons, deleteCoupon, addCoupon } = useApp();
    const { showNotification } = useNotification();

    const handleDelete = (id, code) => {
        if (window.confirm(`Are you sure you want to delete coupon "${code}"?`)) {
            deleteCoupon(id);
            showNotification(`Coupon "${code}" deleted successfully`, 'error');
        }
    };

    const handleCreate = () => {
        const newCoupon = {
            id: Date.now(),
            code: 'EXTRA50',
            discount: '₹50',
            type: 'Flat',
            minOrder: 500,
            usage: '0/Unlimited',
            status: 'Active',
            expiry: '2026-12-31'
        };
        addCoupon(newCoupon);
        showNotification('New coupon code "EXTRA50" created!', 'success');
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Coupon & Offer Engine
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Create promotional codes and discounts for your customers.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<Plus size={18} />} onClick={handleCreate}>Create Coupon</Button>
            </Box>

            <Grid container spacing={3}>
                {coupons.map((coupon) => (
                    <Grid item xs={12} md={6} lg={4} key={coupon.id}>
                        <Paper sx={{ p: 0, borderRadius: 4, overflow: 'hidden', border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                            <Box sx={{
                                p: 2,
                                bgcolor: alpha(coupon.status === 'Active' ? '#8B0000' : '#94a3b8', 0.1),
                                borderBottom: '1px dashed rgba(148, 163, 184, 0.2)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                    <Box sx={{
                                        p: 1,
                                        borderRadius: 1.5,
                                        bgcolor: coupon.status === 'Active' ? 'primary.main' : 'text.secondary',
                                        color: 'white'
                                    }}>
                                        <TicketPercent size={20} />
                                    </Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{coupon.code}</Typography>
                                </Stack>
                                <Chip
                                    label={coupon.status}
                                    size="small"
                                    sx={{
                                        bgcolor: coupon.status === 'Active' ? 'success.main' : 'error.main',
                                        color: 'white',
                                        fontWeight: 700,
                                        height: 20,
                                        fontSize: 10
                                    }}
                                />
                            </Box>

                            <Box sx={{ p: 3 }}>
                                <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5, color: coupon.status === 'Active' ? 'primary.main' : 'text.secondary' }}>
                                    {coupon.discount} <Typography component="span" variant="h6">OFF</Typography>
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                                    {coupon.type} discount on min. order of ₹{coupon.minOrder}
                                </Typography>

                                <Stack spacing={1.5}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Users size={16} color="#94a3b8" />
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>Usage: {coupon.usage}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Calendar size={16} color="#94a3b8" />
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>Expires: {coupon.expiry}</Typography>
                                    </Box>
                                </Stack>

                                <Divider sx={{ my: 2.5, opacity: 0.5 }} />

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Stack direction="row" spacing={1}>
                                        <Button size="small" variant="text" color="primary" startIcon={<Edit size={14} />}>Edit</Button>
                                        <Button
                                            size="small"
                                            variant="text"
                                            color="error"
                                            startIcon={<Trash2 size={14} />}
                                            onClick={() => handleDelete(coupon.id, coupon.code)}
                                        >
                                            Delete
                                        </Button>
                                    </Stack>
                                    <IconButton size="small"><ShoppingBag size={18} /></IconButton>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default CouponManagement;
