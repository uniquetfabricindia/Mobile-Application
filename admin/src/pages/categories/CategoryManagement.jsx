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
    Stack,
    Chip
} from '@mui/material';
import { FolderTree, Plus, Edit, Trash2 } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const CategoryManagement = () => {
    const { hasPermission } = usePermissions();
    const [categories, setCategories] = useState([
        { id: 1, name: 'Sarees', productCount: 45, subcategories: ['Cotton', 'Silk', 'Designer'] },
        { id: 2, name: 'Fabrics', productCount: 32, subcategories: ['Cotton', 'Polyester', 'Blend'] },
        { id: 3, name: 'Kurtas', productCount: 28, subcategories: ['Men', 'Women', 'Kids'] },
    ]);
    const [openDialog, setOpenDialog] = useState(false);
    const [editCategory, setEditCategory] = useState(null);

    const handleSave = () => {
        if (editCategory.id) {
            setCategories(categories.map(c => c.id === editCategory.id ? editCategory : c));
            auditLogger.log('UPDATE', 'Category', editCategory.id, editCategory);
        } else {
            const newCategory = { ...editCategory, id: Date.now(), productCount: 0, subcategories: [] };
            setCategories([...categories, newCategory]);
            auditLogger.log('CREATE', 'Category', newCategory.id, newCategory);
        }
        setOpenDialog(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            setCategories(categories.filter(c => c.id !== id));
            auditLogger.log('DELETE', 'Category', id);
        }
    };

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    Category Management
                </Typography>
                {hasPermission('CATEGORIES_MANAGE') && (
                    <Button
                        variant="contained"
                        startIcon={<Plus size={20} />}
                        onClick={() => {
                            setEditCategory({ name: '' });
                            setOpenDialog(true);
                        }}
                    >
                        Add Category
                    </Button>
                )}
            </Stack>

            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Category Name</strong></TableCell>
                                <TableCell><strong>Products</strong></TableCell>
                                <TableCell><strong>Subcategories</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell>{category.name}</TableCell>
                                    <TableCell>
                                        <Chip label={category.productCount} color="primary" size="small" />
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} flexWrap="wrap">
                                            {category.subcategories.map((sub, idx) => (
                                                <Chip key={idx} label={sub} size="small" variant="outlined" />
                                            ))}
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="center">
                                        {hasPermission('CATEGORIES_MANAGE') && (
                                            <Stack direction="row" spacing={1} justifyContent="center">
                                                <IconButton size="small" onClick={() => {
                                                    setEditCategory(category);
                                                    setOpenDialog(true);
                                                }}>
                                                    <Edit size={18} />
                                                </IconButton>
                                                <IconButton size="small" onClick={() => handleDelete(category.id)} color="error">
                                                    <Trash2 size={18} />
                                                </IconButton>
                                            </Stack>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editCategory?.id ? 'Edit Category' : 'Add New Category'}</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Category Name"
                        value={editCategory?.name || ''}
                        onChange={(e) => setEditCategory({ ...editCategory, name: e.target.value })}
                        sx={{ mt: 2 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default CategoryManagement;
