import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Avatar,
    IconButton,
    Stack,
    Chip,
    TextField,
    InputAdornment,
    alpha,
    Modal,
    Fade,
    Backdrop,
    Divider,
    Grid
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Search, MoreVertical, ShieldAlert, UserCheck, Eye, Mail, Calendar, CreditCard, ShoppingBag } from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const UserManagement = () => {
    const { users, updateUserStatus } = useApp();
    const { showNotification } = useNotification();
    const [selectedUser, setSelectedUser] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleOpenModal = (user) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedUser(null);
    };

    const columns = [
        {
            field: 'user',
            headerName: 'User',
            width: 250,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ height: '100%' }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>{params.row.name.charAt(0)}</Avatar>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>{params.row.name}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2, mt: 0.1 }}>{params.row.email}</Typography>
                    </Box>
                </Stack>
            )
        },
        { field: 'joined', headerName: 'Joined Date', width: 130 },
        { field: 'orders', headerName: 'Orders', width: 100 },
        {
            field: 'spent',
            headerName: 'Total Spent',
            width: 150,
            renderCell: (params) => <Typography variant="body2" fontWeight={600}>₹{params.value.toLocaleString()}</Typography>
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 120,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    size="small"
                    sx={{
                        bgcolor: params.value === 'Active' ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                        color: params.value === 'Active' ? '#10b981' : '#ef4444',
                        fontWeight: 700
                    }}
                />
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            renderCell: (params) => (
                <Stack direction="row" spacing={1}>
                    <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenModal(params.row)}
                    >
                        <Eye size={18} />
                    </IconButton>
                    {params.row.status === 'Active' ? (
                        <IconButton
                            size="small"
                            color="error"
                            onClick={() => {
                                updateUserStatus(params.row.id, 'Blocked');
                                showNotification(`${params.row.name} has been blocked`, 'error');
                            }}
                        >
                            <ShieldAlert size={18} />
                        </IconButton>
                    ) : (
                        <IconButton
                            size="small"
                            color="success"
                            onClick={() => {
                                updateUserStatus(params.row.id, 'Active');
                                showNotification(`${params.row.name} has been unblocked`, 'success');
                            }}
                        >
                            <UserCheck size={18} />
                        </IconButton>
                    )}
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
                        User Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        View customer details, order history and manage account status.
                    </Typography>
                </Box>
                <TextField
                    size="small"
                    placeholder="Search users..."
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={18} color="#94a3b8" />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ width: 300 }}
                />
            </Box>

            <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ height: 600, width: '100%' }}>
                    <DataGrid
                        rows={users}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[10]}
                        disableSelectionOnClick
                        sx={{ border: 'none' }}
                    />
                </Box>
            </Paper>

            {/* User Details Modal */}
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
                        width: { xs: '90%', sm: 500 },
                        borderRadius: 4,
                        boxShadow: 24,
                        p: 0,
                        overflow: 'hidden'
                    }}>
                        {selectedUser && (
                            <Box>
                                <Box sx={{
                                    p: 3,
                                    bgcolor: alpha('#8B0000', 0.05),
                                    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Customer Profile</Typography>
                                    <Chip
                                        label={selectedUser.status}
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            bgcolor: selectedUser.status === 'Active' ? 'success.main' : 'error.main',
                                            color: 'white'
                                        }}
                                    />
                                </Box>

                                <Box sx={{ p: 4 }}>
                                    <Stack spacing={3} alignItems="center">
                                        <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32 }}>
                                            {selectedUser.name.charAt(0)}
                                        </Avatar>
                                        <Box sx={{ textAlign: 'center' }}>
                                            <Typography variant="h5" sx={{ fontWeight: 800 }}>{selectedUser.name}</Typography>
                                            <Typography variant="body2" color="text.secondary">{selectedUser.email}</Typography>
                                        </Box>

                                        <Divider sx={{ width: '100%' }} />

                                        <Grid container spacing={2}>
                                            <Grid item xs={6}>
                                                <Stack spacing={1}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <ShoppingBag size={16} color="#D4AF37" />
                                                        <Typography variant="caption" color="text.secondary">Total Orders</Typography>
                                                    </Box>
                                                    <Typography variant="body1" fontWeight={700}>{selectedUser.orders}</Typography>
                                                </Stack>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <Stack spacing={1}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <CreditCard size={16} color="#D4AF37" />
                                                        <Typography variant="caption" color="text.secondary">Total Spent</Typography>
                                                    </Box>
                                                    <Typography variant="body1" fontWeight={700}>₹{selectedUser.spent.toLocaleString()}</Typography>
                                                </Stack>
                                            </Grid>
                                            <Grid item xs={12}>
                                                <Stack spacing={1}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <Calendar size={16} color="#D4AF37" />
                                                        <Typography variant="caption" color="text.secondary">Joined Date</Typography>
                                                    </Box>
                                                    <Typography variant="body1" fontWeight={700}>{selectedUser.joined}</Typography>
                                                </Stack>
                                            </Grid>
                                        </Grid>

                                        <Button fullWidth variant="outlined" onClick={handleCloseModal} sx={{ mt: 2 }}>
                                            Close Profile
                                        </Button>
                                    </Stack>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Fade>
            </Modal>
        </Box>
    );
};

export default UserManagement;
