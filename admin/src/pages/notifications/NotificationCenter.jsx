import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Button,
    Grid,
    TextField,
    MenuItem,
    Stack,
    Alert,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip
} from '@mui/material';
import { Bell, Send } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const NotificationCenter = () => {
    const { hasPermission } = usePermissions();
    const [notification, setNotification] = useState({
        type: 'order_update',
        title: '',
        message: '',
        target: 'all'
    });
    const [sentNotifications, setSentNotifications] = useState([
        { id: 1, title: 'Order Shipped', type: 'order_update', sent: '2026-02-08', recipients: 150 },
        { id: 2, title: 'Low Stock Alert', type: 'stock_alert', sent: '2026-02-07', recipients: 5 },
    ]);

    const handleSend = () => {
        const newNotification = {
            id: Date.now(),
            ...notification,
            sent: new Date().toISOString().split('T')[0],
            recipients: notification.target === 'all' ? 500 : 50
        };
        setSentNotifications([newNotification, ...sentNotifications]);
        auditLogger.log('SEND', 'Notification', newNotification.id, newNotification);
        setNotification({ type: 'order_update', title: '', message: '', target: 'all' });
        alert('Notification sent successfully!');
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
                Notification Center
            </Typography>

            <Alert severity="info" sx={{ mb: 3 }}>
                <strong>Admin Restriction:</strong> You can send operational notifications only (order updates, stock alerts). System-wide announcements require Super Admin approval.
            </Alert>

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                            Send Notification
                        </Typography>

                        <Stack spacing={2}>
                            <TextField
                                fullWidth
                                select
                                label="Notification Type"
                                value={notification.type}
                                onChange={(e) => setNotification({ ...notification, type: e.target.value })}
                            >
                                <MenuItem value="order_update">Order Update</MenuItem>
                                <MenuItem value="stock_alert">Stock Alert</MenuItem>
                                <MenuItem value="promotional">Promotional</MenuItem>
                            </TextField>

                            <TextField
                                fullWidth
                                label="Title"
                                value={notification.title}
                                onChange={(e) => setNotification({ ...notification, title: e.target.value })}
                            />

                            <TextField
                                fullWidth
                                label="Message"
                                multiline
                                rows={4}
                                value={notification.message}
                                onChange={(e) => setNotification({ ...notification, message: e.target.value })}
                            />

                            <TextField
                                fullWidth
                                select
                                label="Target Audience"
                                value={notification.target}
                                onChange={(e) => setNotification({ ...notification, target: e.target.value })}
                            >
                                <MenuItem value="all">All Customers</MenuItem>
                                <MenuItem value="recent">Recent Customers</MenuItem>
                                <MenuItem value="vip">VIP Customers</MenuItem>
                            </TextField>

                            {hasPermission('NOTIFICATIONS_SEND') && (
                                <Button
                                    variant="contained"
                                    startIcon={<Send size={20} />}
                                    onClick={handleSend}
                                    disabled={!notification.title || !notification.message}
                                >
                                    Send Notification
                                </Button>
                            )}
                        </Stack>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                            Recent Notifications
                        </Typography>

                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell><strong>Title</strong></TableCell>
                                        <TableCell><strong>Type</strong></TableCell>
                                        <TableCell><strong>Sent</strong></TableCell>
                                        <TableCell><strong>Recipients</strong></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {sentNotifications.map((notif) => (
                                        <TableRow key={notif.id}>
                                            <TableCell>{notif.title}</TableCell>
                                            <TableCell>
                                                <Chip label={notif.type} size="small" />
                                            </TableCell>
                                            <TableCell>{notif.sent}</TableCell>
                                            <TableCell>{notif.recipients}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default NotificationCenter;
