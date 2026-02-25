import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import { Home as HomeIcon, SentimentDissatisfied as SadIcon } from '@mui/icons-material';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                px: 3,
                bgcolor: 'background.default',
                textAlign: 'center',
            }}
        >
            <Box sx={{ position: 'relative' }}>
                <Typography
                    sx={{
                        fontSize: { xs: '7rem', sm: '10rem' },
                        fontWeight: 900,
                        lineHeight: 1,
                        letterSpacing: '-4px',
                        color: 'transparent',
                        WebkitTextStroke: '2px',
                        WebkitTextStrokeColor: 'primary.main',
                        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 0 32px rgba(25,118,210,0.35))',
                        userSelect: 'none',
                    }}
                >
                    404
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
                <SadIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
                <Typography variant="h5" fontWeight={700} color="text.primary">
                    Page not found
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ maxWidth: 360 }}
                >
                    The page you're looking for doesn't exist or has been moved.
                    Head back to the dashboard to continue.
                </Typography>
            </Box>

            <Button
                variant="contained"
                size="large"
                startIcon={<HomeIcon />}
                onClick={() => navigate('/dashboard')}
                sx={{
                    borderRadius: 2.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 4,
                    boxShadow: '0 4px 14px rgba(25,118,210,0.35)',
                    '&:hover': { boxShadow: '0 6px 20px rgba(25,118,210,0.5)' },
                }}
            >
                Go to Dashboard
            </Button>
        </Box>
    );
}
