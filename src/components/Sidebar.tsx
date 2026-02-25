import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useThemeMode } from '../context/ThemeContext';
import {
    Box,
    Collapse,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Tooltip,
    Typography,
    Avatar,
    Stack,
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    Inventory2 as ProductsIcon,
    ExpandLess,
    ExpandMore,
    ViewList as AllProductsIcon,
    People as UsersIcon,
    ChevronLeft,
    ChevronRight,
    DarkMode as DarkModeIcon,
    LightMode as LightModeIcon,
} from '@mui/icons-material';

const DRAWER_WIDTH = 240;
const DRAWER_COLLAPSED = 68;

interface NavItem {
    label: string;
    icon: React.ReactNode;
    path?: string;
    children?: { label: string; icon: React.ReactNode; path: string }[];
}

const NAV_ITEMS: NavItem[] = [
    {
        label: 'Dashboard',
        icon: <DashboardIcon fontSize="small" />,
        path: '/dashboard',
    },
    {
        label: 'Products',
        icon: <ProductsIcon fontSize="small" />,
        children: [
            { label: 'All Products', icon: <AllProductsIcon fontSize="small" />, path: '/dashboard/products' },
        ],
    },
];

const LIST_ITEMS: NavItem[] = [
    { label: 'Users', icon: <UsersIcon fontSize="small" />, path: '/dashboard/users' },
];

interface SidebarProps {
    isMobile: boolean;
    mobileOpen: boolean;
    onMobileClose: () => void;
    onMobileOpen?: () => void;
}

export default function Sidebar({ isMobile, mobileOpen, onMobileClose }: SidebarProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { mode, toggleTheme } = useThemeMode();
    const [collapsed, setCollapsed] = useState(false);
    const [productsOpen, setProductsOpen] = useState(true);

    const isDark = mode === 'dark';

    // On mobile, drawer is never "collapsed" — it's either open or closed
    const isCollapsed = !isMobile && collapsed;
    const drawerWidth = isCollapsed ? DRAWER_COLLAPSED : DRAWER_WIDTH;

    const isActive = (path?: string) =>
        path ? location.pathname === path : false;

    const isChildActive = (children?: NavItem['children']) =>
        children?.some((c) => location.pathname === c.path) ?? false;

    // Navigate and auto-close drawer on mobile
    const go = (path: string) => {
        navigate(path);
        if (isMobile) onMobileClose();
    };

    const itemSx = (active: boolean) => ({
        borderRadius: '10px',
        mx: 1,
        mb: 0.25,
        minHeight: 40,
        color: active ? '#1976d2' : 'text.secondary',
        bgcolor: active ? (isDark ? 'rgba(25,118,210,0.15)' : '#e8f0fe') : 'transparent',
        '& .MuiListItemIcon-root': {
            color: active ? '#1976d2' : 'text.secondary',
            minWidth: isCollapsed ? 0 : 36,
        },
        '&:hover': {
            bgcolor: active
                ? (isDark ? 'rgba(25,118,210,0.15)' : '#e8f0fe')
                : (isDark ? 'rgba(255,255,255,0.06)' : '#f4f6f8'),
            color: '#1976d2',
            '& .MuiListItemIcon-root': { color: '#1976d2' },
        },
    });

    const renderItem = (item: NavItem) => {
        const active = isActive(item.path);
        const btn = (
            <ListItemButton
                sx={itemSx(active)}
                onClick={() => item.path && go(item.path)}
            >
                <ListItemIcon>{item.icon}</ListItemIcon>
                {!isCollapsed && (
                    <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: active ? 600 : 500 }}
                    />
                )}
            </ListItemButton>
        );
        return isCollapsed ? (
            <Tooltip key={item.label} title={item.label} placement="right" arrow>
                {btn}
            </Tooltip>
        ) : (
            <Box key={item.label}>{btn}</Box>
        );
    };

    const drawerContent = (
        <>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent={isCollapsed ? 'center' : 'space-between'}
                sx={{ px: isCollapsed ? 1 : 2, py: 2, minHeight: 64 }}
            >
                {!isCollapsed && (
                    <Typography fontWeight={700} fontSize="1rem" color="text.primary" noWrap>
                        Product<span style={{ color: '#1976d2' }}>Hub</span>
                    </Typography>
                )}
                {!isMobile && (
                    <IconButton
                        size="small"
                        onClick={() => setCollapsed((v) => !v)}
                        sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: '8px',
                            width: 28,
                            height: 28,
                            color: 'text.secondary',
                            '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#f4f6f8' },
                        }}
                    >
                        {isCollapsed ? <ChevronRight fontSize="small" /> : <ChevronLeft fontSize="small" />}
                    </IconButton>
                )}
            </Stack>

            <Divider sx={{ mx: 1, mb: 1 }} />

            <List disablePadding sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>

                {isCollapsed ? (
                    <Tooltip title="Dashboard" placement="right" arrow>
                        <ListItemButton
                            sx={itemSx(isActive('/dashboard'))}
                            onClick={() => go('/dashboard')}
                        >
                            <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
                        </ListItemButton>
                    </Tooltip>
                ) : (
                    <ListItemButton
                        sx={itemSx(isActive('/dashboard'))}
                        onClick={() => go('/dashboard')}
                    >
                        <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
                        <ListItemText
                            primary="Dashboard"
                            primaryTypographyProps={{
                                fontSize: '0.875rem',
                                fontWeight: isActive('/dashboard') ? 600 : 500,
                            }}
                        />
                    </ListItemButton>
                )}

                {isCollapsed ? (
                    <Tooltip title="Products" placement="right" arrow>
                        <ListItemButton
                            sx={itemSx(isChildActive(NAV_ITEMS[1].children))}
                            onClick={() => go('/dashboard/products')}
                        >
                            <ListItemIcon><ProductsIcon fontSize="small" /></ListItemIcon>
                        </ListItemButton>
                    </Tooltip>
                ) : (
                    <>
                        <ListItemButton
                            sx={itemSx(isChildActive(NAV_ITEMS[1].children))}
                            onClick={() => setProductsOpen((v) => !v)}
                        >
                            <ListItemIcon><ProductsIcon fontSize="small" /></ListItemIcon>
                            <ListItemText
                                primary="Products"
                                primaryTypographyProps={{
                                    fontSize: '0.875rem',
                                    fontWeight: isChildActive(NAV_ITEMS[1].children) ? 600 : 500,
                                }}
                            />
                            {productsOpen ? <ExpandLess sx={{ fontSize: 18, color: '#aaa' }} /> : <ExpandMore sx={{ fontSize: 18, color: '#aaa' }} />}
                        </ListItemButton>
                        <Collapse in={productsOpen} timeout="auto" unmountOnExit>
                            <List disablePadding>
                                {NAV_ITEMS[1].children?.map((child) => (
                                    <ListItemButton
                                        key={child.path}
                                        sx={{ ...itemSx(isActive(child.path)), pl: 4.5 }}
                                        onClick={() => go(child.path)}
                                    >
                                        <ListItemIcon>{child.icon}</ListItemIcon>
                                        <ListItemText
                                            primary={child.label}
                                            primaryTypographyProps={{
                                                fontSize: '0.82rem',
                                                fontWeight: isActive(child.path) ? 600 : 400,
                                            }}
                                        />
                                    </ListItemButton>
                                ))}
                            </List>
                        </Collapse>
                    </>
                )}

                <Box sx={{ px: 2, pt: 2, pb: 0.5 }}>
                    {!isCollapsed && (
                        <Typography variant="caption" color="text.disabled" fontWeight={600} letterSpacing={0.8} textTransform="uppercase">
                            General
                        </Typography>
                    )}
                    {isCollapsed && <Divider sx={{ my: 1 }} />}
                </Box>

                {LIST_ITEMS.map((item) => renderItem(item))}
            </List>

            <Divider sx={{ mx: 1, mt: 1 }} />
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{
                    px: isCollapsed ? 1 : 1.5,
                    py: 1.75,
                    justifyContent: isCollapsed ? 'center' : 'space-between',
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Avatar
                        sx={{
                            width: 32,
                            height: 32,
                            bgcolor: '#1976d2',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            flexShrink: 0,
                        }}
                    >
                        SK
                    </Avatar>
                    {!isCollapsed && (
                        <Box overflow="hidden">
                            <Typography fontSize="0.82rem" fontWeight={600} color="text.primary" noWrap>
                                Sanjeev K.
                            </Typography>
                            <Typography fontSize="0.72rem" color="text.secondary" noWrap>
                                Admin
                            </Typography>
                        </Box>
                    )}
                </Stack>

                <Tooltip title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'} placement="right" arrow>
                    <IconButton
                        size="small"
                        onClick={toggleTheme}
                        sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: '8px',
                            width: 28,
                            height: 28,
                            color: isDark ? '#f59e0b' : '#718096',
                            flexShrink: 0,
                            '&:hover': { bgcolor: isDark ? 'rgba(245,158,11,0.1)' : '#f4f6f8' },
                        }}
                    >
                        {isDark
                            ? <LightModeIcon sx={{ fontSize: 16 }} />
                            : <DarkModeIcon sx={{ fontSize: 16 }} />}
                    </IconButton>
                </Tooltip>
            </Stack>
        </>
    );

    const drawerSx = {
        '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            border: 'none',
            transition: 'width 0.2s ease',
            overflowX: 'hidden',
            display: 'flex',
            flexDirection: 'column' as const,
        },
    };

    // ── Mobile: temporary overlay drawer ───────────────────────────
    if (isMobile) {
        return (
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onMobileClose}
                ModalProps={{ keepMounted: true }} // better performance on mobile
                sx={{ ...drawerSx, '& .MuiDrawer-paper': { ...drawerSx['& .MuiDrawer-paper'], width: DRAWER_WIDTH } }}
            >
                {drawerContent}
            </Drawer>
        );
    }

    // ── Desktop: permanent drawer (participates in flex row) ───────
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                transition: 'width 0.2s ease',
                ...drawerSx,
            }}
        >
            {drawerContent}
        </Drawer>
    );
}
