import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Chip
} from '@mui/material';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Layers,
    Image,
    Users,
    TicketPercent,
    Settings,
    Bell,
    Search as SeoIcon,
    LogOut
} from 'lucide-react';

const menuItems = [
    { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { text: 'Products', icon: <Package size={20} />, path: '/products' },
    { text: 'Categories', icon: <Layers size={20} />, path: '/categories' },
    { text: 'Collections', icon: <Layers size={20} />, path: '/collections' },
    { text: 'Orders', icon: <ShoppingCart size={20} />, path: '/orders' },
    { text: 'CMS Content', icon: <Image size={20} />, path: '/cms' },
    { text: 'Coupons/Offers', icon: <TicketPercent size={20} />, path: '/coupons' },
    { text: 'Users', icon: <Users size={20} />, path: '/users' },
    { text: 'Notifications', icon: <Bell size={20} />, path: '/notifications' },
    { text: 'SEO Settings', icon: <SeoIcon size={20} />, path: '/seo' },
    { text: 'Admin Management', icon: <Settings size={20} />, path: '/system/admins' },
    { text: 'Activity Logs', icon: <Bell size={20} />, path: '/activity-logs' },
];

const Sidebar = ({ mobileOpen, onDrawerToggle, drawerWidth }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const drawerContent = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 3 }}>
                {/* Logo and Brand */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box sx={{
                        width: 40,
                        height: 40,
                        bgcolor: 'secondary.main',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)'
                    }}>
                        <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 900 }}>U</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: -0.5, color: 'primary.main' }}>
                            Unique <Typography component="span" variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>t</Typography>
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Super Admin Portal
                        </Typography>
                    </Box>
                </Box>

                {/* Panel Identification Badge */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: 0.5 }}>
                        SUPER ADMIN
                    </Typography>
                    <Chip
                        label="Full Access"
                        size="small"
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            height: 20
                        }}
                    />
                </Box>
            </Box>

            <List sx={{ px: 2, flexGrow: 1 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                onClick={() => {
                                    navigate(item.path);
                                    if (mobileOpen) onDrawerToggle();
                                }}
                                sx={{
                                    borderRadius: 2,
                                    bgcolor: isActive ? 'primary.main' : 'transparent',
                                    color: isActive ? 'white' : 'text.secondary',
                                    border: isActive ? '1px solid #D4AF37' : '1px solid transparent',
                                    '&:hover': {
                                        bgcolor: isActive ? 'primary.dark' : 'rgba(139, 0, 0, 0.05)',
                                        color: isActive ? 'white' : 'primary.main',
                                    },
                                }}
                            >
                                <ListItemIcon sx={{
                                    minWidth: 40,
                                    color: isActive ? 'white' : 'inherit'
                                }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 16, fontWeight: isActive ? 700 : 500, fontFamily: '"Playfair Display", serif' }} />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Divider sx={{ mx: 2, my: 2 }} />

            <List sx={{ px: 2, pb: 2 }}>
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={handleLogout}
                        sx={{
                            borderRadius: 2,
                            color: 'text.secondary',
                            '&:hover': { color: 'secondary.main', bgcolor: 'rgba(236, 72, 153, 0.05)' }
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                            <LogOut size={20} />
                        </ListItemIcon>
                        <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 16, fontWeight: 700, fontFamily: '"Playfair Display", serif' }} />
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    return (
        <Box
            component="nav"
            sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}
        >
            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', lg: 'none' },
                    '& .MuiDrawer-paper': { width: drawerWidth },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Desktop Drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', lg: 'block' },
                    '& .MuiDrawer-paper': { width: drawerWidth },
                }}
                open
            >
                {drawerContent}
            </Drawer>
        </Box>
    );
};

export default Sidebar;
