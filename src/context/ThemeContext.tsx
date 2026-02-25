import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// ── Types ──────────────────────────────────────────────────────────
type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
    mode: ThemeMode;
    toggleTheme: () => void;
}

// ── Context ────────────────────────────────────────────────────────
const ThemeContext = createContext<ThemeContextValue>({
    mode: 'light',
    toggleTheme: () => { },
});

export const useThemeMode = () => useContext(ThemeContext);

// ── MUI theme factory ──────────────────────────────────────────────
function buildMuiTheme(mode: ThemeMode) {
    return createTheme({
        palette: {
            mode,
            primary: { main: '#1976d2' },
            ...(mode === 'dark'
                ? {
                    background: {
                        default: '#0f1117',
                        paper: '#1a1d27',
                    },
                    text: {
                        primary: '#e2e8f0',
                        secondary: '#94a3b8',
                    },
                    divider: '#2d3248',
                }
                : {
                    background: {
                        default: '#f7f8fa',
                        paper: '#ffffff',
                    },
                    text: {
                        primary: '#111827',
                        secondary: '#6b7280',
                    },
                    divider: '#f0f0f0',
                }),
        },
        typography: {
            fontFamily: "'Inter', 'Roboto', system-ui, sans-serif",
        },
        components: {
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        backgroundColor: mode === 'dark' ? '#1a1d27' : '#ffffff',
                        borderRight: mode === 'dark' ? '1px solid #2d3248' : '1px solid #f0f0f0',
                    },
                },
            },
            MuiTableHead: {
                styleOverrides: {
                    root: {
                        '& th': {
                            backgroundColor: mode === 'dark' ? '#1e2130' : '#f9fafb',
                        },
                    },
                },
            },
        },
        shape: { borderRadius: 10 },
    });
}

// ── Provider ───────────────────────────────────────────────────────
export function AppThemeProvider({ children }: { children: React.ReactNode }) {
    const stored = (localStorage.getItem('theme') as ThemeMode) ?? 'light';
    const [mode, setMode] = useState<ThemeMode>(stored);

    // sync html data-theme + localStorage
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', mode);
        localStorage.setItem('theme', mode);
    }, [mode]);

    const toggleTheme = () => setMode((m) => (m === 'light' ? 'dark' : 'light'));

    const muiTheme = useMemo(() => buildMuiTheme(mode), [mode]);

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <MuiThemeProvider theme={muiTheme}>
                <CssBaseline />
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
}
