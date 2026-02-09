import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Avatar,
    Stack,
    Chip,
    TextField,
    InputAdornment,
    alpha
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Search, History, Shield, User } from 'lucide-react';

const mockLogs = [
    { id: 1, admin: 'Rahul Sharma', action: 'Published Product', module: 'Products', target: 'UT-PL-001', time: '2026-02-06 18:20', ip: '192.168.1.1' },
    { id: 2, admin: 'Priya Patel', action: 'Changed Order Status', module: 'Orders', target: '#ORD-9021', time: '2026-02-06 17:45', ip: '192.168.1.5' },
    { id: 3, admin: 'Rahul Sharma', action: 'Created Coupon', module: 'Marketing', target: 'WELCOME10', time: '2026-02-06 16:30', ip: '192.168.1.1' },
    { id: 4, admin: 'Sonia Gill', action: 'Modified Banner', module: 'CMS', target: 'Summer Slider', time: '2026-02-06 15:15', ip: '192.168.1.8' },
    { id: 5, admin: 'Admin System', action: 'Low Stock Alert Triggered', module: 'System', target: 'UT-LS-089', time: '2026-02-06 14:00', ip: 'Localhost' },
];

const ActivityLogs = () => {
    const columns = [
        {
            field: 'admin',
            headerName: 'Administrator',
            width: 200,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ height: '100%' }}>
                    <Avatar sx={{ width: 28, height: 28, bgcolor: 'primary.main', fontSize: 10 }}>
                        {params.value.charAt(0)}
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>{params.value}</Typography>
                </Stack>
            )
        },
        {
            field: 'action',
            headerName: 'Action Taken',
            width: 250,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', py: 0.5 }}>
                    <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>{params.value}</Typography>
                    <Typography variant="caption" color="primary.main" sx={{ lineHeight: 1.2, fontWeight: 700, mt: 0.1 }}>{params.row.target}</Typography>
                </Box>
            )
        },
        {
            field: 'module',
            headerName: 'Module',
            width: 130,
            renderCell: (params) => (
                <Chip label={params.value} size="small" variant="outlined" sx={{ borderRadius: 1.5, fontSize: 11 }} />
            )
        },
        { field: 'time', headerName: 'Timestamp', width: 180 },
        {
            field: 'ip',
            headerName: 'IP Address',
            width: 130,
            renderCell: (params) => <Typography variant="caption" color="text.secondary">{params.value}</Typography>
        }
    ];

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Activity & Audit Logs
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Transparent tracking of all administrative actions in the system.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: alpha('#10b981', 0.1), color: '#10b981', display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Shield size={16} />
                        <Typography variant="caption" fontWeight={700}>System Secure</Typography>
                    </Box>
                    <TextField
                        size="small"
                        placeholder="Search logs..."
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={18} color="#94a3b8" />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Stack>
            </Box>

            <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ height: 600, width: '100%' }}>
                    <DataGrid
                        rows={mockLogs}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[10]}
                        disableSelectionOnClick
                        sx={{ border: 'none' }}
                    />
                </Box>
            </Paper>
        </Box>
    );
};

export default ActivityLogs;
