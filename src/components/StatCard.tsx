import { Skeleton } from '@mui/material';

// ── Props ──────────────────────────────────────────────────────────
interface StatCardProps {
    label: string;
    value: string;
    sub: string;
    icon: React.ReactNode;
    /** Colour key — controls the icon wrapper background. */
    color: 'blue' | 'green' | 'amber' | 'purple' | 'red' | string;
}

// ── Stat Card ──────────────────────────────────────────────────────
export function StatCard({ label, value, sub, icon, color }: StatCardProps) {
    return (
        <div className="db-stat-card">
            <div className={`db-stat-icon ${color}`}>{icon}</div>
            <div className="db-stat-info">
                <div className="db-stat-label">{label}</div>
                <div className="db-stat-value">{value}</div>
                <div className="db-stat-sub">{sub}</div>
            </div>
        </div>
    );
}

// ── Skeleton ───────────────────────────────────────────────────────
export function StatCardSkeleton() {
    return (
        <div className="db-stat-card">
            <Skeleton
                variant="rounded"
                width={46}
                height={46}
                sx={{ borderRadius: '12px', flexShrink: 0 }}
            />
            <div className="db-stat-info" style={{ flex: 1 }}>
                <Skeleton variant="text" width="50%" height={14} sx={{ mb: 0.5 }} />
                <Skeleton variant="text" width="70%" height={28} sx={{ mb: 0.25 }} />
                <Skeleton variant="text" width="60%" height={13} />
            </div>
        </div>
    );
}
