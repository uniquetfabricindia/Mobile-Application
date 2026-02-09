import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Button,
    Grid,
    TextField,
    Stack,
    Alert,
    Tabs,
    Tab
} from '@mui/material';
import { FileText, Save } from 'lucide-react';
import { usePermissions } from '../../context/PermissionContext';
import { auditLogger } from '../../utils/AuditLogger';

const CMSContent = () => {
    const { hasPermission } = usePermissions();
    const [activeTab, setActiveTab] = useState(0);
    const [content, setContent] = useState({
        homepage: { title: 'Welcome to Unique-t Fabric India', description: 'Premium fabrics and traditional wear' },
        about: { title: 'About Us', description: 'We are a leading fabric retailer...' },
        contact: { title: 'Contact Us', description: 'Get in touch with us...' }
    });

    const handleSave = (page) => {
        auditLogger.log('UPDATE', 'CMS Content', page, content[page]);
        alert('Content saved successfully!');
    };

    const pages = [
        { key: 'homepage', label: 'Homepage' },
        { key: 'about', label: 'About Page' },
        { key: 'contact', label: 'Contact Page' }
    ];

    const currentPage = pages[activeTab].key;

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
                CMS Content Management
            </Typography>

            <Alert severity="info" sx={{ mb: 3 }}>
                <strong>Admin Restriction:</strong> You can edit page content but cannot modify SEO meta tags or sitemap settings.
            </Alert>

            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ mb: 3 }}>
                    {pages.map((page, idx) => (
                        <Tab key={page.key} label={page.label} />
                    ))}
                </Tabs>

                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Page Title"
                            value={content[currentPage].title}
                            onChange={(e) => setContent({
                                ...content,
                                [currentPage]: { ...content[currentPage], title: e.target.value }
                            })}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Page Description"
                            multiline
                            rows={6}
                            value={content[currentPage].description}
                            onChange={(e) => setContent({
                                ...content,
                                [currentPage]: { ...content[currentPage], description: e.target.value }
                            })}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Stack direction="row" spacing={2}>
                            {hasPermission('CMS_EDIT') && (
                                <Button
                                    variant="contained"
                                    startIcon={<Save size={20} />}
                                    onClick={() => handleSave(currentPage)}
                                >
                                    Save Changes
                                </Button>
                            )}
                        </Stack>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
};

export default CMSContent;
