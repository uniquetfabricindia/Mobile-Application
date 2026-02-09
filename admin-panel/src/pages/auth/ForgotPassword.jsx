import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Link,
    Stack,
    InputAdornment,
    alpha
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [emailSent, setEmailSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setEmailSent(true);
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
                {!emailSent ? (
                    <Stack spacing={4}>
                        <Box sx={{ textAlign: 'center' }}>
                            <IconButton
                                onClick={() => navigate('/login')}
                                sx={{ mb: 2, bgcolor: alpha('#8B0000', 0.1), color: 'primary.main' }}
                            >
                                <ArrowLeft size={20} />
                            </IconButton>
                            <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -1 }}>
                                Reset Password
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                Enter your admin email and we'll send you a recovery link.
                            </Typography>
                        </Box>

                        <form onSubmit={handleSubmit}>
                            <Stack spacing={3}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    variant="outlined"
                                    placeholder="admin@uniquet.in"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Mail size={18} color="#94a3b8" />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    sx={{ py: 1.5, fontWeight: 700 }}
                                >
                                    Send Recovery Link
                                </Button>
                            </Stack>
                        </form>

                        <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="caption" color="text.secondary">
                                Remember your password? <Link onClick={() => navigate('/login')} sx={{ cursor: 'pointer', color: 'primary.main', fontWeight: 600 }}>Sign In</Link>
                            </Typography>
                        </Box>
                    </Stack>
                ) : (
                    <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{
                            width: 80,
                            height: 80,
                            bgcolor: alpha('#10b981', 0.1),
                            color: '#10b981',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 4
                        }}>
                            <CheckCircle size={40} />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>Check Your Email</Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            We've sent a password recovery link to your email. Please check your inbox and spam folder.
                        </Typography>
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => navigate('/login')}
                            sx={{ py: 1.5, fontWeight: 700 }}
                        >
                            Return to Login
                        </Button>
                    </Box>
                )}
            </Paper>
        </Box>
    );
};

// Re-using IconButton from MUI
import { IconButton as MuiIconButton } from '@mui/material';
const IconButton = ({ children, sx, onClick }) => (
    <MuiIconButton onClick={onClick} sx={sx}>{children}</MuiIconButton>
);

export default ForgotPassword;
