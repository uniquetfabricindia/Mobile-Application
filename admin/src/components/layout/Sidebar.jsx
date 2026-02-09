import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePermission } from '../../context/PermissionContext';
import { PERMISSIONS } from '../../config/permissions';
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
    Users,
    TicketPercent,
    Image,
    Warehouse,
    Bell,
    ClipboardList,
    Activity
} from 'lucide-react';

const Sidebar = ({ mobileOpen, onDrawerToggle, drawerWidth }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { hasPermission } = usePermission();

    // Menu items with permission requirements - OPERATIONAL ONLY
    const menuItems = [
        { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { text: 'Orders', icon: <ShoppingCart size={20} />, path: '/orders', permission: PERMISSIONS.ORDERS_VIEW },
        { text: 'Inventory', icon: <Warehouse size={20} />, path: '/inventory', permission: PERMISSIONS.INVENTORY_UPDATE },
        { text: 'Tasks', icon: <ClipboardList size={20} />, path: '/tasks' },
        { text: 'Activity Log', icon: <Activity size={20} />, path: '/activity' },
    ];

    // Filter menu items based on permissions
    const visibleMenuItems = menuItems.filter(item =>
        !item.permission || hasPermission(item.permission)
    );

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
                            Admin Portal
                        </Typography>
                    </Box>
                </Box>

                {/* Panel Identification Badge */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'secondary.main', letterSpacing: 0.5 }}>
                        ADMIN
                    </Typography>
                    <Chip
                        label="Operational"
                        size="small"
                        sx={{
                            bgcolor: 'secondary.main',
                            color: 'black',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            height: 20
                        }}
                    />
                </Box>
            </Box>

            <Divider />

            <List sx={{ px: 2, flexGrow: 1 }}>
                {visibleMenuItems.map((item) => {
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
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{
                                        fontSize: 16,
                                        fontWeight: isActive ? 700 : 500,
                                        fontFamily: '"Playfair Display", serif'
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Divider />

            <Box sx={{ p: 2 }}>
                <Typography variant="caption" color="text.secondary" sx={{ px: 2 }}>
                    {user?.email}
                </Typography>
            </Box>
        </Box>
    );

    return (
        <Box
            component="nav"
            sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}
        >
            {/* Mobile drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', lg: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Desktop drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', lg: 'block' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
                open
            >
                {drawerContent}
            </Drawer>
        </Box>
    );
};

export default Sidebar;
