import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Avatar,
    Stack,
    Chip,
    Button,
    IconButton,
    alpha
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Shield, Plus, MoreVertical, Mail, Edit } from 'lucide-react';

const mockAdmins = [
    { id: 1, name: 'Vikram Singh', email: 'vikram@uniquet.in', role: 'Super Admin', status: 'Active', lastLogin: '2 hour ago' },
    { id: 2, name: 'Priya Patel', email: 'priya@uniquet.in', role: 'Order Manager', status: 'Active', lastLogin: '10 mins ago' },
    { id: 3, name: 'Rahul Sharma', email: 'rahul@uniquet.in', role: 'Content Manager', status: 'Active', lastLogin: '1 day ago' },
    { id: 4, name: 'Sonia Gill', email: 'sonia@uniquet.in', role: 'Order Manager', status: 'Offline', lastLogin: '3 days ago' },
];

const AdminManagement = () => {
    const getRoleColor = (role) => {
        switch (role) {
            case 'Super Admin': return { bg: alpha('#8B0000', 0.1), text: '#8B0000' };
            case 'Order Manager': return { bg: alpha('#f59e0b', 0.1), text: '#f59e0b' };
            case 'Content Manager': return { bg: alpha('#10b981', 0.1), text: '#10b981' };
            default: return { bg: alpha('#94a3b8', 0.1), text: '#94a3b8' };
        }
    };

    const columns = [
        {
            field: 'admin',
            headerName: 'Administrator',
            width: 250,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ height: '100%' }}>
                    <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>{params.row.name.charAt(0)}</Avatar>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.2 }}>{params.row.name}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2, mt: 0.2 }}>{params.row.email}</Typography>
                    </Box>
                </Stack>
            )
        },
        {
            field: 'role',
            headerName: 'Access Level',
            width: 180,
            renderCell: (params) => {
                const style = getRoleColor(params.value);
                return (
                    <Chip
                        label={params.value}
                        size="small"
                        sx={{ bgcolor: style.bg, color: style.text, fontWeight: 700, px: 1 }}
                    />
                );
            }
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 120,
            renderCell: (params) => (
                <Typography variant="body2" sx={{
                    color: params.value === 'Active' ? 'success.main' : 'text.secondary',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: params.value === 'Active' ? 'success.main' : 'text.secondary' }} />
                    {params.value}
                </Typography>
            )
        },
        { field: 'lastLogin', headerName: 'Last Login', width: 150 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            renderCell: () => (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ height: '100%' }}>
                    <IconButton size="small" color="primary"><Edit size={18} /></IconButton>
                    <IconButton size="small"><Mail size={18} /></IconButton>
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
                        Admin Access Control
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Manage internal staff accounts and assign role-based permissions.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<Plus size={18} />}>Invite Administrator</Button>
            </Box>

            <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ p: 2, bgcolor: alpha('#f59e0b', 0.05), borderBottom: '1px solid rgba(245, 158, 11, 0.2)', display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Shield size={20} color="#f59e0b" />
                    <Typography variant="body2" fontWeight={600} color="#f59e0b">
                        Security Tip: Use strong passwords and enable 2FA for all administrative accounts.
                    </Typography>
                </Box>
                <Box sx={{ height: 500, width: '100%' }}>
                    <DataGrid
                        rows={mockAdmins}
                        columns={columns}
                        pageSize={5}
                        rowsPerPageOptions={[5]}
                        disableSelectionOnClick
                        sx={{ border: 'none' }}
                    />
                </Box>
            </Paper>
        </Box>
    );
};

export default AdminManagement;
