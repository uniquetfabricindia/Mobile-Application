import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    TextField,
    Button,
    Stack,
    Divider,
    Chip,
    IconButton,
    alpha
} from '@mui/material';
import { Send, Bell, Mail, MessageSquare, Plus, MoreVertical, Eye } from 'lucide-react';

const NotificationCenter = () => {
    const history = [
        { id: 1, title: 'Summer Flash Sale', channel: 'Push', sentTo: '1,240 Users', date: '2026-02-06', status: 'Delivered' },
        { id: 2, title: 'New Arrival Alert', channel: 'Email', sentTo: '4,500 Users', date: '2026-02-05', status: 'Sent' },
        { id: 3, title: 'Order Confirmation #9021', channel: 'Email', sentTo: '1 User', date: '2026-02-06', status: 'Delivered' },
    ];

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Notification Management
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    Engage your customers with automated push, email, and WhatsApp notifications.
                </Typography>
            </Box>

            <Grid container spacing={4}>
                <Grid item xs={12} lg={4}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Send New Notification</Typography>
                        <Stack spacing={2.5}>
                            <TextField fullWidth label="Notification Title" placeholder="e.g. Flash Sale Live!" />
                            <TextField
                                fullWidth
                                label="Message Body"
                                multiline
                                rows={3}
                                placeholder="Type your message here..."
                            />
                            <Box>
                                <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 600 }}>Select Channels</Typography>
                                <Stack direction="row" spacing={1}>
                                    <Chip icon={<Bell size={14} />} label="Push" onClick={() => { }} color="primary" />
                                    <Chip icon={<Mail size={14} />} label="Email" onClick={() => { }} variant="outlined" />
                                    <Chip icon={<MessageSquare size={14} />} label="WhatsApp" onClick={() => { }} variant="outlined" />
                                </Stack>
                            </Box>
                            <TextField select fullWidth label="Target Audience" defaultValue="All Users">
                                <option value="All Users">All Users</option>
                                <option value="Active Last 30 Days">Active Last 30 Days</option>
                                <option value="VIP Customers">VIP Customers</option>
                            </TextField>
                            <Button fullWidth variant="contained" startIcon={<Send size={18} />}>Send Blast</Button>
                        </Stack>
                    </Paper>
                </Grid>

                <Grid item xs={12} lg={8}>
                    <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                        <Box sx={{ p: 3, borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                            <Typography variant="h6" fontWeight={700}>Notification History</Typography>
                        </Box>
                        <Box sx={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                        <th style={{ padding: '16px 24px' }}>Notification</th>
                                        <th style={{ padding: '16px 24px' }}>Channel</th>
                                        <th style={{ padding: '16px 24px' }}>To</th>
                                        <th style={{ padding: '16px 24px' }}>Status</th>
                                        <th style={{ padding: '16px 24px', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {history.map((notif) => (
                                        <tr key={notif.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.05)' }}>
                                            <td style={{ padding: '16px 24px' }}>
                                                <Typography variant="body2" fontWeight={600}>{notif.title}</Typography>
                                                <Typography variant="caption" color="text.secondary">{notif.date}</Typography>
                                            </td>
                                            <td style={{ padding: '16px 24px' }}>
                                                <Chip label={notif.channel} size="small" variant="outlined" />
                                            </td>
                                            <td style={{ padding: '16px 24px' }}>{notif.sentTo}</td>
                                            <td style={{ padding: '16px 24px' }}>
                                                <Chip
                                                    label={notif.status}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: alpha('#10b981', 0.1),
                                                        color: '#10b981',
                                                        fontWeight: 700
                                                    }}
                                                />
                                            </td>
                                            <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                                <IconButton size="small"><Eye size={16} /></IconButton>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default NotificationCenter;
