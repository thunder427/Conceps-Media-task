import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Link,
    OutlinedInput,
    Stack,
    TextField,
    Typography,
    Paper,
} from '@mui/material';
import { Visibility, VisibilityOff, Apple } from '@mui/icons-material';

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 48 48">
        <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.3 33.9 29.8 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.6 20-20.5 0-1.4-.1-2.7-.5-4.5z" />
        <path fill="#34A853" d="M6.3 14.7l7 5.1C15 16.1 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 16.3 3 9.7 7.9 6.3 14.7z" />
        <path fill="#FBBC05" d="M24 45c5.5 0 10.5-1.9 14.4-5.1l-6.6-5.4C29.8 36.3 27 37 24 37c-5.7 0-10.2-3.1-11.8-7.5l-7 5.4C9.8 41.2 16.4 45 24 45z" />
        <path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.8 2.4-2.4 4.4-4.5 5.9l6.6 5.4C41.8 36.3 45 30.7 45 24.5c0-1.4-.1-2.7-.5-4.5z" />
    </svg>
);

export default function SignIn() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleTogglePassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/dashboard', { replace: true });
    };

    return (
        <Paper
            elevation={0}
            sx={{
                width: '100%',
                borderRadius: 3,
                p: '36px 32px 32px',
                boxShadow: '0 4px 32px 0 rgba(0,0,0,0.10)',
                bgcolor: '#fff',
            }}
        >
            <Stack alignItems="center" spacing={0.5} mb={3}>
                <Typography variant="h6" fontWeight={600} sx={{ fontSize: '1.15rem', color: '#111' }}>
                    Sign in
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Need an account?{' '}
                    <Link
                        component="button"
                        type="button"
                        underline="hover"
                        sx={{ fontWeight: 500 }}
                        onClick={() => navigate('/signup')}
                    >
                        Sign up
                    </Link>
                </Typography>
            </Stack>

            <Stack direction="row" spacing={1.5} mb={2}>
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<GoogleIcon />}
                    sx={{
                        borderColor: '#dadce0',
                        color: '#3c4043',
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: '0.85rem',
                        py: 1,
                        '&:hover': { borderColor: '#bbb', bgcolor: '#f8f9fa' },
                    }}
                >
                    Use Google
                </Button>
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Apple sx={{ color: '#111' }} />}
                    sx={{
                        borderColor: '#dadce0',
                        color: '#3c4043',
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: '0.85rem',
                        py: 1,
                        '&:hover': { borderColor: '#bbb', bgcolor: '#f8f9fa' },
                    }}
                >
                    Use Apple
                </Button>
            </Stack>

            <Divider sx={{ my: 2, color: 'text.disabled', fontSize: '0.75rem', fontWeight: 500 }}>
                OR
            </Divider>

            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2}>
                    <Box>
                        <Typography variant="body2" fontWeight={500} mb={0.5} color="#333">
                            Email
                        </Typography>
                        <TextField
                            fullWidth
                            size="small"
                            type="email"
                            placeholder="email@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            inputProps={{ 'aria-label': 'email' }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 1.5,
                                    fontSize: '0.875rem',
                                    color: '#111827',
                                    '& fieldset': { borderColor: '#e0e0e0' },
                                    '&:hover fieldset': { borderColor: '#bbb' },
                                    '&.Mui-focused fieldset': { borderColor: '#1976d2', borderWidth: 1.5 },
                                },
                                '& .MuiOutlinedInput-input::placeholder': { color: '#9ca3af', opacity: 1 },
                            }}
                        />
                    </Box>

                    <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                            <Typography variant="body2" fontWeight={500} color="#333">
                                Password
                            </Typography>
                            <Link href="#" underline="hover" variant="body2" sx={{ fontWeight: 500, fontSize: '0.8rem' }}>
                                Forgot Password?
                            </Link>
                        </Stack>
                        <OutlinedInput
                            fullWidth
                            size="small"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            inputProps={{ 'aria-label': 'password' }}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleTogglePassword}
                                        edge="end"
                                        size="small"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? (
                                            <Visibility sx={{ fontSize: 18, color: '#aaa' }} />
                                        ) : (
                                            <VisibilityOff sx={{ fontSize: 18, color: '#aaa' }} />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                            sx={{
                                borderRadius: 1.5,
                                fontSize: '0.875rem',
                                color: '#111827',
                                '& fieldset': { borderColor: '#e0e0e0' },
                                '&:hover fieldset': { borderColor: '#bbb' },
                                '&.Mui-focused fieldset': { borderColor: '#1976d2', borderWidth: 1.5 },
                                '& input::placeholder': { color: '#9ca3af', opacity: 1 },
                            }}
                        />
                    </Box>

                    <FormControlLabel
                        control={
                            <Checkbox
                                size="small"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                sx={{ color: '#bbb', '&.Mui-checked': { color: '#1976d2' } }}
                            />
                        }
                        label={
                            <Typography variant="body2" color="#555">
                                Remember me
                            </Typography>
                        }
                        sx={{ mx: 0 }}
                    />

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        sx={{
                            bgcolor: '#1976d2',
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            borderRadius: 1.5,
                            py: 1.25,
                            boxShadow: 'none',
                            '&:hover': { bgcolor: '#1565c0', boxShadow: 'none' },
                        }}
                    >
                        Sign In
                    </Button>
                </Stack>
            </Box>
        </Paper>
    );
}