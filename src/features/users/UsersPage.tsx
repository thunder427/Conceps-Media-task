import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Avatar, Skeleton, Alert, Box,
} from '@mui/material';
import { Search as SearchIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material';
import type { DummyUser, UsersApiResponse } from '../../types/user';
import '../../styles/users/user-style.css';

// ── Constants ──────────────────────────────────────────────────────
const PAGE_SIZE_OPTIONS = [5, 10, 20];

// ── Role badge ─────────────────────────────────────────────────────
function RoleBadge({ role }: { role: string }) {
    const cls = role === 'admin' ? 'admin' : role === 'moderator' ? 'moderator' : 'user';
    return <span className={`up-role-badge ${cls}`}>{role}</span>;
}

// ── Skeleton rows ──────────────────────────────────────────────────
function SkeletonRows({ rows, cols }: { rows: number; cols: number }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, i) => (
                <TableRow key={i}>
                    <TableCell><Skeleton variant="text" width={24} height={16} /></TableCell>
                    <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                            <Skeleton variant="circular" width={36} height={36} sx={{ flexShrink: 0 }} />
                            <Box>
                                <Skeleton variant="text" width={110} height={15} sx={{ mb: 0.25 }} />
                                <Skeleton variant="text" width={140} height={12} />
                            </Box>
                        </Box>
                    </TableCell>
                    {Array.from({ length: cols - 2 }).map((_, j) => (
                        <TableCell key={j}>
                            <Skeleton variant="text" width={j === 0 ? 100 : j === 1 ? 90 : j === 2 ? 80 : 60} height={15} />
                            {j === 0 && <Skeleton variant="text" width={70} height={12} sx={{ mt: 0.25 }} />}
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    );
}

// ── Pagination buttons ─────────────────────────────────────────────
function Pagination({
    page, totalPages, onPage,
}: { page: number; totalPages: number; onPage: (p: number) => void }) {
    const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
        if (totalPages <= 7) return i + 1;
        if (page <= 4) return i + 1;
        if (page >= totalPages - 3) return totalPages - 6 + i;
        return page - 3 + i;
    });

    return (
        <div className="up-page-controls">
            <button className="up-page-btn" disabled={page === 1} onClick={() => onPage(page - 1)}>‹</button>
            {pages.map((p) => (
                <button
                    key={p}
                    className={`up-page-btn${p === page ? ' active' : ''}`}
                    onClick={() => onPage(p)}
                >
                    {p}
                </button>
            ))}
            <button className="up-page-btn" disabled={page === totalPages} onClick={() => onPage(page + 1)}>›</button>
        </div>
    );
}

// ── Main page ──────────────────────────────────────────────────────
export default function UsersPage() {
    const navigate = useNavigate();
    const [users, setUsers] = useState<DummyUser[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // ── Debounce search ────────────────────────────────────────────
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1); // reset to first page on new search
        }, 400);
        return () => clearTimeout(timer);
    }, [search]);

    // ── Fetch ──────────────────────────────────────────────────────
    const fetchUsers = useCallback(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        const skip = (page - 1) * limit;
        const baseUrl = debouncedSearch.trim()
            ? `https://dummyjson.com/users/search?q=${encodeURIComponent(debouncedSearch)}&limit=${limit}&skip=${skip}`
            : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

        fetch(baseUrl)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                return res.json() as Promise<UsersApiResponse>;
            })
            .then((data) => {
                if (!cancelled) {
                    setUsers(data.users);
                    setTotal(data.total);
                    setLoading(false);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Failed to load users.');
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, [page, limit, debouncedSearch]);

    useEffect(() => {
        const cleanup = fetchUsers();
        return cleanup;
    }, [fetchUsers]);

    // ── Derived ────────────────────────────────────────────────────
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const firstItem = total === 0 ? 0 : (page - 1) * limit + 1;
    const lastItem = Math.min(page * limit, total);

    const TABLE_COLS = 6; // no, user, company, phone, location, role

    return (
        <div className="up-page">
            <div className="up-header">
                <h1>Users</h1>
                <p>Manage and view all registered users.</p>
            </div>

            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error} — Please check your connection and try again.
                </Alert>
            )}

            <div className="up-toolbar">
                <p className="up-result-count">
                    {loading
                        ? 'Loading…'
                        : total === 0
                            ? 'No users found'
                            : <>Showing <strong>{firstItem}–{lastItem}</strong> of <strong>{total}</strong> users</>}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="up-search-wrap">
                        <span className="up-search-icon"><SearchIcon sx={{ fontSize: 16 }} /></span>
                        <input
                            type="text"
                            className="up-search-input"
                            placeholder="Search users…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search users"
                        />
                    </div>
                    <button
                        className="up-create-btn"
                        onClick={() => navigate('/dashboard/users/create')}
                        aria-label="Create new user"
                    >
                        <PersonAddIcon sx={{ fontSize: 15 }} />
                        Create User
                    </button>
                </div>
            </div>

            <div className="up-table-card">
                <TableContainer sx={{ maxHeight: '62vh', overflowY: 'auto' }}>
                    <Table size="small" aria-label="users table" stickyHeader>
                        <TableHead>
                            <TableRow sx={{ '& th': { bgcolor: 'var(--bg-thead)', fontWeight: 700, fontSize: '0.78rem', color: 'var(--text-muted)', py: 1.5, borderBottom: '1px solid var(--border-thead)' } }}>
                                <TableCell width={48}>No</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Department</TableCell>
                                <TableCell>Phone</TableCell>
                                <TableCell>Location</TableCell>
                                <TableCell>Role</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody sx={{ '& tr': { '&:hover': { bgcolor: 'var(--bg-hover)' } }, '& td': { py: 1.25, fontSize: '0.83rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)' } }}>
                            {loading ? (
                                <SkeletonRows rows={limit} cols={TABLE_COLS} />
                            ) : !error && users.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={TABLE_COLS} align="center" sx={{ py: 6, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        No users found{debouncedSearch ? ` for "${debouncedSearch}"` : ''}.
                                    </TableCell>
                                </TableRow>
                            ) : !error && users.map((user, idx) => (
                                <TableRow key={user.id}>
                                    <TableCell sx={{ color: '#9ca3af', fontWeight: 600, fontSize: '0.78rem !important' }}>
                                        {String((page - 1) * limit + idx + 1).padStart(2, '0')}
                                    </TableCell>

                                    <TableCell>
                                        <div className="up-user-cell">
                                            <Avatar
                                                src={user.image}
                                                alt={`${user.firstName} ${user.lastName}`}
                                                sx={{ width: 36, height: 36, fontSize: '0.8rem' }}
                                            >
                                                {user.firstName[0]}{user.lastName[0]}
                                            </Avatar>
                                            <div className="up-user-info">
                                                <div className="up-user-name">{user.firstName} {user.lastName}</div>
                                                <div className="up-user-email">{user.email}</div>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell>
                                        <div className="up-company-name">{user.company.name}</div>
                                        <div className="up-company-dept">{user.company.department}</div>
                                    </TableCell>

                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{user.phone}</TableCell>

                                    <TableCell>
                                        <span className="up-location">
                                            {user.address.city}, {user.address.state}
                                        </span>
                                    </TableCell>

                                    <TableCell><RoleBadge role={user.role} /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {!loading && !error && total > 0 && (
                    <div className="up-pagination">
                        <div className="up-per-page">
                            <span>Show</span>
                            <select
                                value={limit}
                                onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
                                aria-label="Rows per page"
                            >
                                {PAGE_SIZE_OPTIONS.map((n) => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                            <span>per page</span>
                        </div>

                        <span className="up-page-info">
                            {firstItem}–{lastItem} of <strong>{total}</strong>
                        </span>

                        <Pagination page={page} totalPages={totalPages} onPage={setPage} />
                    </div>
                )}
            </div>
        </div>
    );
}
