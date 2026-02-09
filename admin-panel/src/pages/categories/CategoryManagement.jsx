import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Button,
    Stack,
    IconButton,
    Chip,
    alpha,
    Modal,
    Fade,
    Backdrop,
    Divider,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from '@mui/material';
import { Plus, Edit, Trash2, Layers, ChevronRight, Image as ImageIcon, Eye, X } from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const CategoryManagement = () => {
    const { categories, deleteCategory, updateCategory } = useApp();
    const { showNotification } = useNotification();
    const [selectedCategory, setSelectedCategory] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isSubcategoryDialogOpen, setIsSubcategoryDialogOpen] = React.useState(false);
    const [currentCategory, setCurrentCategory] = React.useState(null);
    const [newSubcategory, setNewSubcategory] = React.useState('');

    const handleOpenModal = (cat) => {
        setSelectedCategory(cat);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedCategory(null);
    };

    const handleOpenSubcategoryDialog = (cat) => {
        setCurrentCategory(cat);
        setNewSubcategory('');
        setIsSubcategoryDialogOpen(true);
    };

    const handleCloseSubcategoryDialog = () => {
        setIsSubcategoryDialogOpen(false);
        setCurrentCategory(null);
        setNewSubcategory('');
    };

    const handleAddSubcategory = () => {
        if (!newSubcategory.trim()) {
            showNotification('Please enter a subcategory name', 'error');
            return;
        }

        if (currentCategory.sub.includes(newSubcategory.trim())) {
            showNotification('Subcategory already exists', 'error');
            return;
        }

        const updatedCategory = {
            ...currentCategory,
            sub: [...currentCategory.sub, newSubcategory.trim()]
        };

        updateCategory(currentCategory.id, updatedCategory);
        showNotification(`Subcategory "${newSubcategory}" added successfully`, 'success');
        handleCloseSubcategoryDialog();
    };

    const handleDeleteSubcategory = (category, subcategoryName) => {
        if (window.confirm(`Delete subcategory "${subcategoryName}"?`)) {
            const updatedCategory = {
                ...category,
                sub: category.sub.filter(s => s !== subcategoryName)
            };
            updateCategory(category.id, updatedCategory);
            showNotification(`Subcategory "${subcategoryName}" deleted`, 'success');
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Categories & Collections
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Organize your products into logical groups and dynamic collections.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<Plus size={18} />}>Create Category</Button>
            </Box>

            <Grid container spacing={3}>
                {categories.map((cat) => (
                    <Grid item xs={12} md={6} key={cat.name}>
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                                    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: alpha('#8B0000', 0.1), color: 'primary.main' }}>
                                        <Layers size={24} />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700}>{cat.name}</Typography>
                                        <Typography variant="caption" color="text.secondary">{cat.count} Products</Typography>
                                    </Box>
                                </Box>
                                <Stack direction="row" spacing={1}>
                                    <IconButton size="small" onClick={() => handleOpenModal(cat)}><Eye size={18} /></IconButton>
                                    <IconButton size="small"><Edit size={18} /></IconButton>
                                    <IconButton size="small" color="error" onClick={() => {
                                        if (window.confirm(`Delete ${cat.name}?`)) {
                                            deleteCategory(cat.id);
                                            showNotification('Category deleted', 'success');
                                        }
                                    }}><Trash2 size={18} /></IconButton>
                                </Stack>
                            </Box>

                            <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 600, color: 'text.secondary' }}>Subcategories</Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {cat.sub.map(s => (
                                    <Chip
                                        key={s}
                                        label={s}
                                        size="small"
                                        variant="outlined"
                                        onDelete={() => handleDeleteSubcategory(cat, s)}
                                        deleteIcon={<X size={14} />}
                                        sx={{ borderRadius: 1.5 }}
                                    />
                                ))}
                                <Chip
                                    icon={<Plus size={14} />}
                                    label="Add"
                                    size="small"
                                    color="primary"
                                    sx={{ borderRadius: 1.5, cursor: 'pointer' }}
                                    onClick={() => handleOpenSubcategoryDialog(cat)}
                                />
                            </Box>

                            <Divider sx={{ my: 2.5, opacity: 0.5 }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="caption" color="text.secondary">Banner: Not Set</Typography>
                                <Button size="small" startIcon={<ImageIcon size={14} />}>Set Banner</Button>
                            </Box>
                        </Paper>
                    </Grid>
                ))}

                {/* Dynamic Collections Section */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3, borderRadius: 4, mt: 2, bgcolor: alpha('#8B0000', 0.02), border: '1px dashed #8B0000' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="h6" fontWeight={700}>Dynamic Collections</Typography>
                                <Typography variant="body2" color="text.secondary">Create collections based on rules like "Under ₹999" or "Trending".</Typography>
                            </Box>
                            <Button variant="outlined">Add Dynamic Collection</Button>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* Category Details Modal */}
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
                        {selectedCategory && (
                            <Box>
                                <Box sx={{
                                    p: 3,
                                    bgcolor: alpha('#8B0000', 0.05),
                                    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Category Info</Typography>
                                    <Chip label="Master Category" size="small" sx={{ fontWeight: 700 }} />
                                </Box>

                                <Box sx={{ p: 4, textAlign: 'center' }}>
                                    <Box sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        bgcolor: alpha('#8B0000', 0.1),
                                        color: 'primary.main',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px'
                                    }}>
                                        <Layers size={40} />
                                    </Box>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>{selectedCategory.name}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                                        This category contains {selectedCategory.count} active products.
                                    </Typography>

                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, textAlign: 'left', color: 'text.secondary', textTransform: 'uppercase' }}>Sub-Hierarchies</Typography>
                                    <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ mb: 3 }}>
                                        {selectedCategory.sub.map(s => (
                                            <Chip key={s} label={s} sx={{ fontWeight: 600 }} />
                                        ))}
                                    </Stack>

                                    <Button fullWidth variant="contained" onClick={handleCloseModal}>
                                        Done
                                    </Button>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Fade>
            </Modal>

            {/* Add Subcategory Dialog */}
            <Dialog
                open={isSubcategoryDialogOpen}
                onClose={handleCloseSubcategoryDialog}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{ fontWeight: 700 }}>
                    Add Subcategory to {currentCategory?.name}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Subcategory Name"
                        fullWidth
                        variant="outlined"
                        value={newSubcategory}
                        onChange={(e) => setNewSubcategory(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleAddSubcategory();
                            }
                        }}
                        placeholder="e.g., T-Shirts, Jeans, Sarees"
                        sx={{ mt: 2 }}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 0 }}>
                    <Button onClick={handleCloseSubcategoryDialog}>Cancel</Button>
                    <Button
                        variant="contained"
                        onClick={handleAddSubcategory}
                        disabled={!newSubcategory.trim()}
                    >
                        Add Subcategory
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};


export default CategoryManagement;
