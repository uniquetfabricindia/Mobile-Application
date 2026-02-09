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
    Switch,
    FormControlLabel,
    CircularProgress,
    alpha
} from '@mui/material';
import { Save, Globe, Search, Share2, AlertCircle, Image as ImageIcon } from 'lucide-react';

import { useNotification } from '../../context/NotificationContext';

const SEOSettings = () => {
    const { showNotification } = useNotification();
    const [loading, setLoading] = useState(false);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            showNotification('SEO Configuration updated successfully!', 'success');
        }, 1500);
    };

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    SEO Management
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    Optimize your store for search engines to increase organic traffic.
                </Typography>
            </Box>

            <Grid container spacing={4}>
                <Grid item xs={12} lg={8}>
                    <Stack spacing={4}>
                        {/* General SEO */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Globe size={20} color="#D4AF37" />
                                <Typography variant="h6" fontWeight={700}>Global Meta Configuration</Typography>
                            </Box>
                            <Stack spacing={3}>
                                <TextField fullWidth label="Site Title Pattern" defaultValue="[Product] | Unique-t Fabric India" helperText="Use [Product], [Category] as placeholders." />
                                <TextField fullWidth label="Primary Meta Description" multiline rows={3} defaultValue="Premium quality fabrics, stylish shirts, and custom ethnic wear for men, women, and kids. Shop the latest trends at Unique-t Fabric." />
                                <TextField fullWidth label="Default Social Share Image URL" />
                            </Stack>
                        </Paper>

                        {/* Verification & Scripts */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Search size={20} color="#10b981" />
                                <Typography variant="h6" fontWeight={700}>Search Console & Analytics</Typography>
                            </Box>
                            <Stack spacing={3}>
                                <TextField fullWidth label="Google Site Verification ID" />
                                <TextField fullWidth label="Google Analytics (G-ID)" />
                                <TextField fullWidth label="Facebook Pixel ID" />
                            </Stack>
                        </Paper>

                        {/* robots.txt & Sitemap */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <AlertCircle size={20} color="#f59e0b" />
                                <Typography variant="h6" fontWeight={700}>Indexing Control</Typography>
                            </Box>
                            <Stack spacing={3}>
                                <TextField fullWidth label="Custom robots.txt Content" multiline rows={4} defaultValue="User-agent: *\nAllow: /\nSitemap: https://uniquet.in/sitemap.xml" />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderRadius: 2, bgcolor: alpha('#f8fafc', 0.05), border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                    <Box>
                                        <Typography variant="body2" fontWeight={600}>Dynamic Sitemap</Typography>
                                        <Typography variant="caption" color="text.secondary">Automatically update sitemap on product changes.</Typography>
                                    </Box>
                                    <Switch defaultChecked />
                                </Box>
                            </Stack>
                        </Paper>
                    </Stack>
                </Grid>

                <Grid item xs={12} lg={4}>
                    <Stack spacing={4}>
                        {/* Social Preview */}
                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Share2 size={20} color="#D4AF37" />
                                <Typography variant="h6" fontWeight={700}>Social Preview</Typography>
                            </Box>
                            <Box sx={{ border: '1px solid rgba(148, 163, 184, 0.1)', borderRadius: 2, overflow: 'hidden' }}>
                                <Box sx={{ height: 150, bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ImageIcon size={40} color="#94a3b8" />
                                </Box>
                                <Box sx={{ p: 2, bgcolor: alpha('#f8fafc', 0.05) }}>
                                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>UNIQUET.IN</Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>Unique-t Fabric India | Premium Apparel</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>Shop the best fabrics online...</Typography>
                                </Box>
                            </Box>
                        </Paper>

                        <Paper sx={{ p: 3, borderRadius: 4 }}>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Save Changes</Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                                Updates to SEO settings may take up to 48 hours to reflect in search results.
                            </Typography>
                            <Button
                                fullWidth
                                variant="contained"
                                startIcon={loading ? <CircularProgress size={18} /> : <Save size={18} />}
                                onClick={handleSave}
                                disabled={loading}
                            >
                                {loading ? 'Updating...' : 'Update SEO Config'}
                            </Button>
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    );
};

export default SEOSettings;
