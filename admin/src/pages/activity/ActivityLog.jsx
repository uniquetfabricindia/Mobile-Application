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
    TextField,
    InputAdornment,
    Stack,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    alpha
} from '@mui/material';
import {
    Search,
    Package,
    ShoppingCart,
    Edit,
    Truck,
    CheckCircle
} from 'lucide-react';

const ActivityLog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [actionFilter, setActionFilter] = useState('all');

    // Mock data - Admin's own activities
    const activities = [
        {
            id: 1,
            action: 'UPDATE_ORDER_STATUS',
            description: 'Updated order #ORD-1235 status to Processing',
            timestamp: '2026-02-08T14:30:00Z',
            resourceType: 'order',
            resourceId: 'ORD-1235',
            icon: ShoppingCart,
            color: '#3b82f6'
        },
        {
            id: 2,
            action: 'UPDATE_STOCK',
            description: 'Updated stock for Cotton Saree - Red to 15 units',
            timestamp: '2026-02-08T13:15:00Z',
            resourceType: 'product',
            resourceId: 'CS-RED-001',
            icon: Package,
            color: '#10b981'
        },
        {
            id: 3,
            action: 'UPDATE_ORDER_STATUS',
            description: 'Updated order #ORD-1236 status to Shipped',
            timestamp: '2026-02-08T12:00:00Z',
            resourceType: 'order',
            resourceId: 'ORD-1236',
            icon: Truck,
            color: '#8b5cf6'
        },
        {
            id: 4,
            action: 'UPDATE_PRODUCT',
            description: 'Updated product description for Silk Fabric - Blue',
            timestamp: '2026-02-08T10:45:00Z',
            resourceType: 'product',
            resourceId: 'SF-BLU-002',
            icon: Edit,
            color: '#f59e0b'
        },
        {
            id: 5,
            action: 'COMPLETE_TASK',
            description: 'Marked task "Process returns for Order #1220" as completed',
            timestamp: '2026-02-07T16:30:00Z',
            resourceType: 'task',
            resourceId: '2',
            icon: CheckCircle,
            color: '#10b981'
        },
    ];

    const getActionLabel = (action) => {
        const labels = {
            UPDATE_ORDER_STATUS: 'Order Status Update',
            UPDATE_STOCK: 'Stock Update',
            UPDATE_PRODUCT: 'Product Update',
            COMPLETE_TASK: 'Task Completed'
        };
        return labels[action] || action;
    };

    const filteredActivities = activities.filter(activity => {
        const matchesSearch = activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            activity.resourceId.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesAction = actionFilter === 'all' || activity.action === actionFilter;
        return matchesSearch && matchesAction;
    });

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 60) return `${diffMins} mins ago`;
        if (diffHours < 24) return `${diffHours} hours ago`;
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString();
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Activity Log
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    View your activity history
                </Typography>
            </Box>

            {/* Activity Stats */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">Total Activities</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>{activities.length}</Typography>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">Today</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        {activities.filter(a => new Date(a.timestamp).toDateString() === new Date().toDateString()).length}
                    </Typography>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">This Week</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        {activities.filter(a => {
                            const weekAgo = new Date();
                            weekAgo.setDate(weekAgo.getDate() - 7);
                            return new Date(a.timestamp) > weekAgo;
                        }).length}
                    </Typography>
                </Paper>
            </Stack>

            {/* Filters */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                        placeholder="Search activities..."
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
                        <InputLabel>Action Type</InputLabel>
                        <Select
                            value={actionFilter}
                            label="Action Type"
                            onChange={(e) => setActionFilter(e.target.value)}
                        >
                            <MenuItem value="all">All Actions</MenuItem>
                            <MenuItem value="UPDATE_ORDER_STATUS">Order Updates</MenuItem>
                            <MenuItem value="UPDATE_STOCK">Stock Updates</MenuItem>
                            <MenuItem value="UPDATE_PRODUCT">Product Updates</MenuItem>
                            <MenuItem value="COMPLETE_TASK">Task Completions</MenuItem>
                        </Select>
                    </FormControl>
                </Stack>
            </Paper>

            {/* Activities List */}
            <Stack spacing={2}>
                {filteredActivities.map((activity) => {
                    const Icon = activity.icon;
                    return (
                        <Paper key={activity.id} sx={{ p: 3, borderRadius: 3 }}>
                            <Stack direction="row" spacing={2} alignItems="flex-start">
                                <Box sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    bgcolor: alpha(activity.color, 0.1),
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Icon size={20} color={activity.color} />
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                        <Box>
                                            <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                                                {activity.description}
                                            </Typography>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Chip
                                                    label={getActionLabel(activity.action)}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: alpha(activity.color, 0.1),
                                                        color: activity.color,
                                                        fontWeight: 700,
                                                        fontSize: '0.7rem',
                                                        height: 20
                                                    }}
                                                />
                                                <Typography variant="caption" color="text.secondary">
                                                    {activity.resourceType}: {activity.resourceId}
                                                </Typography>
                                            </Stack>
                                        </Box>
                                        <Typography variant="caption" color="text.secondary">
                                            {formatTimestamp(activity.timestamp)}
                                        </Typography>
                                    </Stack>
                                </Box>
                            </Stack>
                        </Paper>
                    );
                })}
            </Stack>

            {/* Restrictions Note */}
            <Paper sx={{ p: 2, mt: 3, bgcolor: alpha('#D4AF37', 0.1), borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    <strong>Note:</strong> This log shows only your activities. Super Admin can view all admin activities.
                    Activity logs cannot be modified or deleted.
                </Typography>
            </Paper>
        </Box>
    );
};

export default ActivityLog;
