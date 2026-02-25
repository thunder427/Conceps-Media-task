import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent, ClipboardEvent } from 'react';
import {
    Box,
    Button,
    Link,
    Stack,
    Typography,
    Paper,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import smartphoneIcon from '../../assets/images/smartphone.svg';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

// Masked phone number display — replace with real value when wired to backend
const MASKED_PHONE = '*******7859';

export default function OtpVerification() {
    const navigate = useNavigate();
    const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [countdown, setCountdown] = useState(RESEND_SECONDS);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Countdown timer
    useEffect(() => {
        timerRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current!);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current!);
    }, []);

    const handleResend = () => {
        setOtp(Array(OTP_LENGTH).fill(''));
        setCountdown(RESEND_SECONDS);
        inputRefs.current[0]?.focus();
        clearInterval(timerRef.current!);
        timerRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current!);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        // TODO: call resend API
        console.log('Resend OTP');
    };

    const focusNext = (index: number) => {
        if (index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
    };

    const focusPrev = (index: number) => {
        if (index > 0) inputRefs.current[index - 1]?.focus();
    };

    const handleChange = (index: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1);
        const updated = [...otp];
        updated[index] = digit;
        setOtp(updated);
        if (digit) focusNext(index);
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace') {
            if (otp[index]) {
                const updated = [...otp];
                updated[index] = '';
                setOtp(updated);
            } else {
                focusPrev(index);
            }
        } else if (e.key === 'ArrowLeft') {
            focusPrev(index);
        } else if (e.key === 'ArrowRight') {
            focusNext(index);
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
        const updated = Array(OTP_LENGTH).fill('');
        pasted.split('').forEach((ch, i) => { updated[i] = ch; });
        setOtp(updated);
        const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
        inputRefs.current[focusIndex]?.focus();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const code = otp.join('');
        // TODO: verify OTP
        console.log({ otp: code });
    };

    const isComplete = otp.every((d) => d !== '');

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
            <Stack alignItems="center" mb={2.5}>
                <Box
                    sx={{
                        width: 72,
                        height: 72,
                        borderRadius: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <img
                        src={smartphoneIcon}
                        alt="Phone"
                        style={{ width: 50, height: 50 }}
                    />
                </Box>
            </Stack>

            <Stack alignItems="center" spacing={0.5} mb={3}>
                <Typography variant="h6" fontWeight={600} sx={{ fontSize: '1.15rem', color: '#111' }}>
                    Verify your phone
                </Typography>
                <Typography variant="body2" color="text.secondary" textAlign="center">
                    Enter the verification code we sent to
                    <br />
                    <Typography
                        component="span"
                        variant="body2"
                        fontWeight={600}
                        color="#111"
                    >
                        {MASKED_PHONE}
                    </Typography>
                </Typography>
            </Stack>

            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={3}>
                    <Stack direction="row" spacing={1.2} justifyContent="center">
                        {otp.map((digit, i) => (
                            <input
                                key={i}
                                ref={(el) => { inputRefs.current[i] = el; }}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                aria-label={`OTP digit ${i + 1}`}
                                onChange={(e) => handleChange(i, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(i, e)}
                                onPaste={handlePaste}
                                onFocus={(e) => e.target.select()}
                                style={{
                                    width: '48px',
                                    height: '52px',
                                    textAlign: 'center',
                                    fontSize: '1.4rem',
                                    fontWeight: 600,
                                    color: '#111',
                                    border: digit
                                        ? '1.5px solid #1976d2'
                                        : '1.5px solid #e0e0e0',
                                    borderRadius: '10px',
                                    outline: 'none',
                                    background: digit ? '#f0f7ff' : '#fafafa',
                                    transition: 'border-color 0.15s, background 0.15s',
                                    caretColor: '#1976d2',
                                    cursor: 'text',
                                    flex: '1 1 0',
                                    minWidth: '0',
                                    maxWidth: '56px',
                                }}
                            />
                        ))}
                    </Stack>

                    <Typography variant="body2" color="text.secondary" textAlign="center">
                        Didn&apos;t receive a code?{countdown > 0 ? ` (${countdown}s) ` : ' '}
                        <Link
                            component="button"
                            type="button"
                            underline="hover"
                            sx={{
                                fontWeight: 500,
                                color: countdown > 0 ? '#aaa' : '#1976d2',
                                pointerEvents: countdown > 0 ? 'none' : 'auto',
                                cursor: countdown > 0 ? 'default' : 'pointer',
                            }}
                            onClick={countdown === 0 ? handleResend : undefined}
                        >
                            Resend
                        </Link>
                    </Typography>

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={!isComplete}
                        sx={{
                            bgcolor: '#1976d2',
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            borderRadius: 1.5,
                            py: 1.25,
                            boxShadow: 'none',
                            '&:hover': { bgcolor: '#1565c0', boxShadow: 'none' },
                            '&.Mui-disabled': { bgcolor: '#c8d8eb', color: '#fff' },
                        }}
                    >
                        Continue
                    </Button>

                    <Typography variant="body2" color="text.secondary" textAlign="center">
                        <Link
                            component="button"
                            type="button"
                            underline="hover"
                            sx={{ fontWeight: 500, color: '#555' }}
                            onClick={() => navigate('/signin')}
                        >
                            ← Back to Sign in
                        </Link>
                    </Typography>
                </Stack>
            </Box>
        </Paper>
    );
}
