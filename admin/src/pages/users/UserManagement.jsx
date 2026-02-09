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
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Chip,
    Grid
} from '@mui/material';
import { Users, Edit, Eye, Search } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const UserManagement = () => {
    const { hasPermission } = usePermissions();
    const [users, setUsers] = useState([
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43210', orders: 12, totalSpent: 45000, status: 'active' },
        { id: 2, name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43211', orders: 8, totalSpent: 28000, status: 'active' },
        { id: 3, name: 'Amit Patel', email: 'amit@example.com', phone: '+91 98765 43212', orders: 15, totalSpent: 62000, status: 'active' },
    ]);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleEdit = (user) => {
        setSelectedUser({ ...user });
        setOpenDialog(true);
    };

    const handleSave = () => {
        setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u));
        auditLogger.log('UPDATE', 'User', selectedUser.id, selectedUser);
        setOpenDialog(false);
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    Customer Management
                </Typography>
            </Stack>

            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <TextField
                    fullWidth
                    placeholder="Search customers by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: <Search size={20} style={{ marginRight: 8 }} />
                    }}
                    sx={{ mb: 3 }}
                />

                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Name</strong></TableCell>
                                <TableCell><strong>Email</strong></TableCell>
                                <TableCell><strong>Phone</strong></TableCell>
                                <TableCell><strong>Orders</strong></TableCell>
                                <TableCell><strong>Total Spent</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.phone}</TableCell>
                                    <TableCell>{user.orders}</TableCell>
                                    <TableCell>₹{user.totalSpent.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Chip label={user.status} color="success" size="small" />
                                    </TableCell>
                                    <TableCell align="center">
                                        {hasPermission('USERS_EDIT') && (
                                            <IconButton size="small" onClick={() => handleEdit(user)}>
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
                <DialogTitle>Edit Customer Details</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Name"
                                value={selectedUser?.name || ''}
                                onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email"
                                value={selectedUser?.email || ''}
                                onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Phone"
                                value={selectedUser?.phone || ''}
                                onChange={(e) => setSelectedUser({ ...selectedUser, phone: e.target.value })}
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

export default UserManagement;
