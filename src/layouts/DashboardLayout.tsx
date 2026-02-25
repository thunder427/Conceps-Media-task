import { useState } from 'react';
import { Box, AppBar, Toolbar, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md')); // < 900px
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            {isMobile && (
                <AppBar
                    position="fixed"
                    elevation={0}
                    sx={{
                        bgcolor: 'background.paper',
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        color: 'text.primary',
                        zIndex: theme.zIndex.drawer + 1,
                    }}
                >
                    <Toolbar sx={{ minHeight: 56, gap: 1 }}>
                        <IconButton
                            edge="start"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open menu"
                            sx={{ color: 'text.primary' }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography fontWeight={700} fontSize="1rem" color="text.primary" noWrap>
                            Product<span style={{ color: '#1976d2' }}>Hub</span>
                        </Typography>
                    </Toolbar>
                </AppBar>
            )}

            <Sidebar
                isMobile={isMobile}
                mobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
            />

            <Box
                component="main"
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'auto',
                    // Push content below mobile top bar
                    ...(isMobile && { mt: '56px' }),
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}
