import React from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    alpha,
    useTheme
} from '@mui/material';
import {
    ShoppingBag,
    Package,
    Truck,
    AlertTriangle,
    Clock
} from 'lucide-react';

const OperationalDashboard = () => {
    const theme = useTheme();

    // Mock data for operational metrics
    const todaysSales = 12450;
    const pendingOrders = 8;
    const shippedOrders = 15;
    const lowStockItems = 3;

    const recentActivity = [
        { id: 1, action: 'Order #1234 marked as Shipped', time: '5 mins ago', icon: Truck },
        { id: 2, action: 'Product "Cotton Saree" stock updated', time: '12 mins ago', icon: Package },
        { id: 3, action: 'New order #1235 received', time: '25 mins ago', icon: ShoppingBag },
        { id: 4, action: 'Low stock alert: Silk Fabric', time: '1 hour ago', icon: AlertTriangle },
    ];

    const assignedTasks = [
        { id: 1, task: 'Update product images for Summer Collection', priority: 'High', status: 'Pending' },
        { id: 2, task: 'Process returns for Order #1220', priority: 'Medium', status: 'In Progress' },
        { id: 3, task: 'Review and approve new coupon requests', priority: 'Low', status: 'Pending' },
    ];

    const SummaryCard = ({ title, value, icon: Icon, color, subtitle }) => (
        <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        {title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800, my: 1 }}>
                        {value}
                    </Typography>
                    {subtitle && (
                        <Typography variant="caption" color="text.secondary">
                            {subtitle}
                        </Typography>
                    )}
                </Box>
                <Box sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 3,
                    bgcolor: alpha(color, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Icon size={28} color={color} />
                </Box>
            </Stack>
        </Paper>
    );

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
                Operational Dashboard
            </Typography>

            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Today's Sales"
                        value={`₹${todaysSales.toLocaleString()}`}
                        icon={ShoppingBag}
                        color={theme.palette.primary.main}
                        subtitle="Operational view only"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Pending Orders"
                        value={pendingOrders}
                        icon={Clock}
                        color="#f59e0b"
                        subtitle="Awaiting processing"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Shipped Today"
                        value={shippedOrders}
                        icon={Truck}
                        color="#10b981"
                        subtitle="On the way"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <SummaryCard
                        title="Low Stock Alerts"
                        value={lowStockItems}
                        icon={AlertTriangle}
                        color="#ef4444"
                        subtitle="Requires attention"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                {/* Recent Activity */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                            Recent Activity
                        </Typography>
                        <Stack spacing={2}>
                            {recentActivity.map((activity) => (
                                <Box key={activity.id} sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    bgcolor: alpha(theme.palette.primary.main, 0.05),
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2
                                }}>
                                    <Box sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 2,
                                        bgcolor: alpha(theme.palette.secondary.main, 0.1),
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <activity.icon size={20} color={theme.palette.secondary.main} />
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {activity.action}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {activity.time}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Paper>
                </Grid>

                {/* Assigned Tasks */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                            Assigned Tasks
                        </Typography>
                        <Stack spacing={2}>
                            {assignedTasks.map((task) => (
                                <Box key={task.id} sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'divider'
                                }}>
                                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {task.task}
                                        </Typography>
                                        <Box sx={{
                                            px: 1.5,
                                            py: 0.5,
                                            borderRadius: 1,
                                            bgcolor: task.priority === 'High' ? alpha('#ef4444', 0.1) :
                                                task.priority === 'Medium' ? alpha('#f59e0b', 0.1) :
                                                    alpha('#10b981', 0.1),
                                            color: task.priority === 'High' ? '#ef4444' :
                                                task.priority === 'Medium' ? '#f59e0b' :
                                                    '#10b981'
                                        }}>
                                            <Typography variant="caption" sx={{ fontWeight: 700 }}>
                                                {task.priority}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Typography variant="caption" color="text.secondary">
                                        Status: {task.status}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default OperationalDashboard;
