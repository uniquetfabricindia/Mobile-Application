import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Link,
    Stack,
    IconButton,
    InputAdornment,
    Checkbox,
    FormControlLabel,
    alpha
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, Lock, AlertCircle } from 'lucide-react';
import { Alert, CircularProgress } from '@mui/material';

const Login = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Redirect if already logged in
    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        setLoading(true);

        // Simulate network delay
        setTimeout(() => {
            const result = login(email, password);
            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.message);
                setLoading(false);
            }
        }, 800);
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'background.default',
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.08) 1px, transparent 0)',
            backgroundSize: '40px 40px',
        }}>
            <Paper sx={{
                p: 5,
                width: '100%',
                maxWidth: 450,
                borderRadius: 4,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.1)'
            }}>
                <Stack spacing={4}>
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{
                            width: 50,
                            height: 50,
                            bgcolor: 'secondary.main',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                            boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)',
                            border: '2px solid rgba(139, 0, 0, 0.2)'
                        }}>
                            <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 900 }}>U</Typography>
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -1 }}>
                            Super Admin Portal
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            Unique-t Fabric India - Full System Access
                        </Typography>
                    </Box>

                    <form onSubmit={handleLogin}>
                        <Stack spacing={2.5}>
                            {error && (
                                <Alert severity="error" icon={<AlertCircle size={18} />} sx={{ mb: 2 }}>
                                    {error}
                                </Alert>
                            )}
                            <TextField
                                fullWidth
                                label="Email Address"
                                placeholder="gauri@gmail.com"
                                variant="outlined"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Lock size={18} color="#94a3b8" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <FormControlLabel
                                    control={<Checkbox size="small" color="primary" />}
                                    label={<Typography variant="body2">Remember me</Typography>}
                                />
                                <Link
                                    onClick={() => navigate('/forgot-password')}
                                    sx={{
                                        color: 'primary.main',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                        '&:hover': { textDecoration: 'underline' }
                                    }}
                                >
                                    Forgot password?
                                </Link>
                            </Box>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{
                                    py: 1.5,
                                    fontWeight: 700,
                                    boxShadow: '0 4px 14px 0 rgba(139, 0, 0, 0.3)'
                                }}
                            >
                                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In to Dashboard'}
                            </Button>
                        </Stack>
                    </form>

                    <Divider>
                        <Typography variant="caption" sx={{ color: 'text.secondary', px: 1 }}>
                            TRUSTED ACCESS ONLY
                        </Typography>
                    </Divider>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                            Need technical support? <Link sx={{ cursor: 'pointer', color: 'text.primary', fontWeight: 600 }}>Contact SysAdmin</Link>
                        </Typography>
                    </Box>
                </Stack>
            </Paper>
        </Box>
    );
};

const Divider = ({ children }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Box sx={{ flexGrow: 1, height: '1px', bgcolor: 'rgba(148, 163, 184, 0.1)' }} />
        <Box sx={{ mx: 1 }}>{children}</Box>
        <Box sx={{ flexGrow: 1, height: '1px', bgcolor: 'rgba(148, 163, 184, 0.1)' }} />
    </Box>
);

export default Login;
