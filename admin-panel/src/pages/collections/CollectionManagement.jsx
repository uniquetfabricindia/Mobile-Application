import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Button,
    Stack,
    Chip,
    IconButton,
    alpha,
    Modal,
    Fade,
    Backdrop
} from '@mui/material';
import { Plus, Edit, Trash2, Tag, Calendar, Package, Eye } from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';

const CollectionManagement = () => {
    const { collections, deleteCollection } = useApp();
    const { showNotification } = useNotification();
    const [selectedCollection, setSelectedCollection] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleOpenModal = (col) => {
        setSelectedCollection(col);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedCollection(null);
    };
    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Collections
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Curate sets of products for special offers or seasonal features.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<Plus size={18} />}>Create Collection</Button>
            </Box>

            <Grid container spacing={3}>
                {collections.map((col) => (
                    <Grid item xs={12} md={6} key={col.name}>
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                                    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: alpha('#D4AF37', 0.1), color: 'secondary.main' }}>
                                        <Tag size={24} />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700}>{col.name}</Typography>
                                        <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                                            <Chip label={col.type} size="small" variant="outlined" sx={{ height: 20, fontSize: 10 }} />
                                            <Chip label={col.status} size="small" sx={{ height: 20, fontSize: 10, bgcolor: alpha('#10b981', 0.1), color: '#10b981', fontWeight: 700 }} />
                                        </Stack>
                                    </Box>
                                </Box>
                                <Stack direction="row" spacing={1}>
                                    <IconButton size="small" onClick={() => handleOpenModal(col)}><Eye size={18} /></IconButton>
                                    <IconButton size="small" color="primary"><Edit size={18} /></IconButton>
                                    <IconButton size="small" color="error" onClick={() => {
                                        if (window.confirm(`Delete ${col.name}?`)) {
                                            deleteCollection(col.id);
                                            showNotification('Collection deleted', 'success');
                                        }
                                    }}><Trash2 size={18} /></IconButton>
                                </Stack>
                            </Box>

                            <Stack spacing={2}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Package size={16} color="#94a3b8" />
                                    <Typography variant="body2" color="text.secondary">
                                        <Typography component="span" variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>{col.products}</Typography> Products Included
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Calendar size={16} color="#94a3b8" />
                                    <Typography variant="body2" color="text.secondary">
                                        Schedule: <Typography component="span" variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>{col.period}</Typography>
                                    </Typography>
                                </Box>
                            </Stack>

                            <Button fullWidth variant="outlined" sx={{ mt: 3, borderStyle: 'dashed' }}>
                                Manage Collection Items
                            </Button>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* Collection Details Modal */}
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
                        {selectedCollection && (
                            <Box>
                                <Box sx={{
                                    p: 3,
                                    bgcolor: alpha('#D4AF37', 0.05),
                                    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Collection Details</Typography>
                                    <Chip label={selectedCollection.type} size="small" color="secondary" sx={{ fontWeight: 700 }} />
                                </Box>

                                <Box sx={{ p: 4 }}>
                                    <Stack spacing={3}>
                                        <Box sx={{ textAlign: 'center' }}>
                                            <Typography variant="h4" sx={{ fontWeight: 800, color: 'secondary.main' }}>{selectedCollection.name}</Typography>
                                            <Typography variant="body2" color="text.secondary">Active Seasonal Collection</Typography>
                                        </Box>

                                        <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 3 }}>
                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary">Included</Typography>
                                                    <Typography variant="body1" fontWeight={700}>{selectedCollection.products} Items</Typography>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <Typography variant="caption" color="text.secondary">Visibility</Typography>
                                                    <Typography variant="body1" fontWeight={700}>{selectedCollection.status}</Typography>
                                                </Grid>
                                            </Grid>
                                        </Box>

                                        <Box>
                                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>Schedule Period</Typography>
                                            <Typography variant="body2" sx={{ p: 1.5, bgcolor: alpha('#94a3b8', 0.05), borderRadius: 2, border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                                {selectedCollection.period}
                                            </Typography>
                                        </Box>

                                        <Button fullWidth variant="contained" color="secondary" onClick={handleCloseModal} sx={{ py: 1.5 }}>
                                            Back to List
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

export default CollectionManagement;
