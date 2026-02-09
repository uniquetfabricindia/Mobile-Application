import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Grid,
    Stack,
    IconButton,
    Switch,
    FormControlLabel,
    TextField,
    Divider,
    alpha,
    Tab,
    Tabs,
    CircularProgress
} from '@mui/material';
import {
    Image as ImageIcon,
    Plus,
    MoreVertical,
    Move,
    Trash2,
    Edit,
    Layout,
    Type,
    Palette,
    Eye
} from 'lucide-react';

import { useNotification } from '../../context/NotificationContext';

const CMSContent = () => {
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    CMS & Content
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    Manage your website and app content without writing code.
                </Typography>
            </Box>

            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
                <Tabs
                    value={activeTab}
                    onChange={handleTabChange}
                    textColor="primary"
                    indicatorColor="primary"
                >
                    <Tab label="Home Banners" />
                    <Tab label="Offer Strips" />
                    <Tab label="Featured Sections" />
                    <Tab label="Static Pages" />
                </Tabs>
            </Box>

            {activeTab === 0 && <BannerManagement />}
            {activeTab === 1 && <OfferStripManagement />}
            {activeTab === 2 && <FeaturedSectionsManagement />}
            {activeTab === 3 && <StaticPageManagement />}
        </Box>
    );
};

const BannerManagement = () => {
    const { showNotification } = useNotification();
    const [banners, setBanners] = useState([
        { id: 1, title: 'Summer Collection 2026', subtitle: 'Up to 50% Off', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80', active: true },
        { id: 2, title: 'New Arrival: Linens', subtitle: 'Premium Quality Fabrics', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80', active: true },
    ]);

    const handleAction = (msg) => {
        showNotification(msg, 'success');
    };

    return (
        <Stack spacing={3}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight={700}>Active Home Banners</Typography>
                <Button variant="contained" startIcon={<Plus size={18} />} onClick={() => handleAction('Banner addition modal would open here')}>Add Banner</Button>
            </Box>

            <Grid container spacing={3}>
                {banners.map((banner, index) => (
                    <Grid item xs={12} md={6} key={banner.id}>
                        <Paper sx={{ p: 2, borderRadius: 4, overflow: 'hidden' }}>
                            <Box sx={{
                                height: 200,
                                borderRadius: 2,
                                overflow: 'hidden',
                                mb: 2,
                                position: 'relative'
                            }}>
                                <img src={banner.image} alt={banner.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <Box sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    bgcolor: 'rgba(0,0,0,0.3)',
                                    p: 3,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center'
                                }}>
                                    <Typography variant="h5" color="white" fontWeight={800}>{banner.title}</Typography>
                                    <Typography variant="body1" color="white">{banner.subtitle}</Typography>
                                </Box>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <IconButton size="small"><Move size={18} /></IconButton>
                                    <Typography variant="body2" fontWeight={600}>Order #{index + 1}</Typography>
                                </Stack>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <FormControlLabel
                                        control={<Switch size="small" checked={banner.active} onChange={() => handleAction(`Banner visibility toggled`)} />}
                                        label={<Typography variant="caption">Active</Typography>}
                                    />
                                    <IconButton size="small" color="primary" onClick={() => handleAction('Banner edit modal would open here')}><Edit size={18} /></IconButton>
                                    <IconButton size="small" color="error" onClick={() => handleAction('Banner deleted successfully')}><Trash2 size={18} /></IconButton>
                                </Stack>
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Stack>
    );
};

const OfferStripManagement = () => {
    const { showNotification } = useNotification();
    const [loading, setLoading] = useState(false);
    const [text, setText] = useState('🎉 Free Shipping on all orders above ₹999! Limited Time Only.');

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            showNotification('Offer strip updated successfully!', 'success');
        }, 1200);
    };

    return (
        <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Announcement / Offer Strip</Typography>
            <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                    <Stack spacing={3}>
                        <TextField
                            fullWidth
                            label="Strip Text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <TextField fullWidth label="Link URL" placeholder="e.g. /collections/offers" />
                        <Grid container spacing={3}>
                            <Grid item xs={6}>
                                <TextField fullWidth label="Background Color" defaultValue="#8B0000" />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField fullWidth label="Text Color" defaultValue="#ffffff" />
                            </Grid>
                        </Grid>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <FormControlLabel control={<Switch defaultChecked />} label="Show on Web" />
                            <FormControlLabel control={<Switch defaultChecked />} label="Show on App" />
                        </Box>
                    </Stack>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Box sx={{ p: 2, borderRadius: 2, bgcolor: alpha('#f8fafc', 0.05), border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', mb: 2, display: 'block' }}>Live Preview</Typography>
                        <Box sx={{
                            p: 1.5,
                            bgcolor: '#8B0000',
                            color: 'white',
                            borderRadius: 1,
                            textAlign: 'center',
                            fontSize: 12,
                            fontWeight: 600
                        }}>
                            {text}
                        </Box>
                    </Box>
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        onClick={handleSave}
                        disabled={loading}
                        startIcon={loading && <CircularProgress size={18} />}
                    >
                        {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

const FeaturedSectionsManagement = () => {
    const sections = [
        { name: 'Featured Collections', type: 'Collections', items: 4 },
        { name: 'Best of Summer', type: 'Products', items: 8 },
        { name: 'Latest Arrivals', type: 'Products', items: 12 },
    ];

    return (
        <Stack spacing={3}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" fontWeight={700}>Homepage Layout Sections</Typography>
                <Button variant="contained" startIcon={<Plus size={18} />}>Add Section</Button>
            </Box>

            {sections.map((section, index) => (
                <Paper key={section.name} sx={{ p: 2, px: 3, borderRadius: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Stack direction="row" spacing={3} alignItems="center">
                            <IconButton size="small"><Move size={20} /></IconButton>
                            <Box>
                                <Typography variant="subtitle1" fontWeight={700}>{section.name}</Typography>
                                <Typography variant="caption" color="text.secondary">Type: {section.type} • {section.items} Items</Typography>
                            </Box>
                        </Stack>
                        <Stack direction="row" spacing={1}>
                            <IconButton color="primary"><Edit size={18} /></IconButton>
                            <IconButton color="error"><Trash2 size={18} /></IconButton>
                        </Stack>
                    </Box>
                </Paper>
            ))}
        </Stack>
    );
};

const StaticPageManagement = () => {
    const pages = [
        { title: 'About Us', slug: '/about', status: 'Published' },
        { title: 'Privacy Policy', slug: '/privacy', status: 'Published' },
        { title: 'Terms & Conditions', slug: '/terms', status: 'Published' },
        { title: 'Contact Us', slug: '/contact', status: 'Draft' },
    ];

    return (
        <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                <Typography variant="h6" fontWeight={700}>Static Pages</Typography>
                <Button variant="contained" size="small">Create Page</Button>
            </Box>
            <Box sx={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                            <th style={{ padding: '16px 24px' }}>Page Title</th>
                            <th style={{ padding: '16px 24px' }}>URL Slug</th>
                            <th style={{ padding: '16px 24px' }}>Status</th>
                            <th style={{ padding: '16px 24px', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pages.map((page) => (
                            <tr key={page.title} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.05)' }}>
                                <td style={{ padding: '16px 24px', fontWeight: 600 }}>{page.title}</td>
                                <td style={{ padding: '16px 24px', color: '#94a3b8' }}>{page.slug}</td>
                                <td style={{ padding: '16px 24px' }}>
                                    <Chip
                                        label={page.status}
                                        size="small"
                                        sx={{
                                            bgcolor: page.status === 'Published' ? alpha('#10b981', 0.1) : alpha('#94a3b8', 0.1),
                                            color: page.status === 'Published' ? '#10b981' : '#94a3b8',
                                            fontWeight: 600
                                        }}
                                    />
                                </td>
                                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                                    <IconButton size="small" color="primary"><Edit size={16} /></IconButton>
                                    <IconButton size="small" color="info"><Eye size={16} /></IconButton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Box>
        </Paper>
    );
};

export default CMSContent;
