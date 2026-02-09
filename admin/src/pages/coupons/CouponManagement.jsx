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
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    Stack,
    Chip,
    Alert,
    MenuItem
} from '@mui/material';
import { Ticket, Edit, Plus } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const CouponManagement = () => {
    const { hasPermission } = usePermissions();
    const [coupons, setCoupons] = useState([
        { id: 1, code: 'SAVE20', discount: 20, type: 'percentage', minOrder: 1000, validUntil: '2026-03-31', usageLimit: 100, used: 45 },
        { id: 2, code: 'FLAT500', discount: 500, type: 'fixed', minOrder: 2000, validUntil: '2026-04-15', usageLimit: 50, used: 12 },
    ]);
    const [openDialog, setOpenDialog] = useState(false);
    const [editCoupon, setEditCoupon] = useState(null);
    const [error, setError] = useState('');

    const handleSave = () => {
        // Validate 50% max discount for percentage coupons
        if (editCoupon.type === 'percentage' && editCoupon.discount > 50) {
            setError('Admin restriction: Maximum discount is 50%');
            return;
        }

        setError('');
        if (editCoupon.id) {
            setCoupons(coupons.map(c => c.id === editCoupon.id ? editCoupon : c));
            auditLogger.log('UPDATE', 'Coupon', editCoupon.id, editCoupon);
        } else {
            const newCoupon = { ...editCoupon, id: Date.now(), used: 0 };
            setCoupons([...coupons, newCoupon]);
            auditLogger.log('CREATE', 'Coupon', newCoupon.id, newCoupon);
        }
        setOpenDialog(false);
    };

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    Coupon Management
                </Typography>
                {hasPermission('COUPONS_CREATE') && (
                    <Button
                        variant="contained"
                        startIcon={<Plus size={20} />}
                        onClick={() => {
                            setEditCoupon({ code: '', discount: '', type: 'percentage', minOrder: '', validUntil: '', usageLimit: '' });
                            setOpenDialog(true);
                            setError('');
                        }}
                    >
                        Create Coupon
                    </Button>
                )}
            </Stack>

            <Alert severity="warning" sx={{ mb: 3 }}>
                <strong>Admin Restriction:</strong> Maximum discount allowed is 50% for percentage-based coupons.
            </Alert>

            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Code</strong></TableCell>
                                <TableCell><strong>Discount</strong></TableCell>
                                <TableCell><strong>Min Order</strong></TableCell>
                                <TableCell><strong>Valid Until</strong></TableCell>
                                <TableCell><strong>Usage</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {coupons.map((coupon) => (
                                <TableRow key={coupon.id}>
                                    <TableCell><strong>{coupon.code}</strong></TableCell>
                                    <TableCell>
                                        {coupon.type === 'percentage' ? `${coupon.discount}%` : `₹${coupon.discount}`}
                                    </TableCell>
                                    <TableCell>₹{coupon.minOrder}</TableCell>
                                    <TableCell>{coupon.validUntil}</TableCell>
                                    <TableCell>
                                        <Chip label={`${coupon.used}/${coupon.usageLimit}`} size="small" />
                                    </TableCell>
                                    <TableCell align="center">
                                        {hasPermission('COUPONS_EDIT') && (
                                            <IconButton size="small" onClick={() => {
                                                setEditCoupon(coupon);
                                                setOpenDialog(true);
                                                setError('');
                                            }}>
                                                <Edit size={18} />
                                            </IconButton>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editCoupon?.id ? 'Edit Coupon' : 'Create New Coupon'}</DialogTitle>
                <DialogContent>
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Coupon Code"
                                value={editCoupon?.code || ''}
                                onChange={(e) => setEditCoupon({ ...editCoupon, code: e.target.value.toUpperCase() })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="Discount Type"
                                value={editCoupon?.type || 'percentage'}
                                onChange={(e) => setEditCoupon({ ...editCoupon, type: e.target.value })}
                            >
                                <MenuItem value="percentage">Percentage (%)</MenuItem>
                                <MenuItem value="fixed">Fixed Amount (₹)</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label={editCoupon?.type === 'percentage' ? 'Discount (%)' : 'Discount (₹)'}
                                type="number"
                                value={editCoupon?.discount || ''}
                                onChange={(e) => setEditCoupon({ ...editCoupon, discount: parseFloat(e.target.value) })}
                                helperText={editCoupon?.type === 'percentage' ? 'Max 50%' : ''}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Min Order Value (₹)"
                                type="number"
                                value={editCoupon?.minOrder || ''}
                                onChange={(e) => setEditCoupon({ ...editCoupon, minOrder: parseFloat(e.target.value) })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Usage Limit"
                                type="number"
                                value={editCoupon?.usageLimit || ''}
                                onChange={(e) => setEditCoupon({ ...editCoupon, usageLimit: parseInt(e.target.value) })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Valid Until"
                                type="date"
                                value={editCoupon?.validUntil || ''}
                                onChange={(e) => setEditCoupon({ ...editCoupon, validUntil: e.target.value })}
                                InputLabelProps={{ shrink: true }}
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

export default CouponManagement;
