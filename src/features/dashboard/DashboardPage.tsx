import { useState, useEffect, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { Alert, Skeleton, Box } from '@mui/material';
import type { Product, ProductApiResponse } from '../../types/product';
import { StatCard, StatCardSkeleton } from '../../components/StatCard';
import { useThemeMode } from '../../context/ThemeContext';
import {
    DASHBOARD_LABELS,
    DASHBOARD_API,
    CHART_COLORS,
    dashboardSubtitle,
} from '../../constants/dashboard.constants';
import {
    Inventory2 as InventoryIcon,
    ShoppingCart as StockIcon,
    Star as StarIcon,
    LocalOffer as DiscountIcon,
} from '@mui/icons-material';
import '../../styles/dashboard/dashboard-style.css';

// ── Types imported from src/types/product.ts ──────────────────────

// ── Badge helper ───────────────────────────────────────────────────
function badgeClass(status: string) {
    if (status === 'In Stock') return 'db-badge in-stock';
    if (status === 'Low Stock') return 'db-badge low';
    return 'db-badge out';
}

// ── Rating cell ────────────────────────────────────────────────────
function RatingCell({ value }: { value: number }) {
    return <span className="db-rating">★ {value.toFixed(1)}</span>;
}


// ── Chart card skeleton ────────────────────────────────────────────
function ChartSkeleton({ height = 280 }: { height?: number }) {
    return (
        <div className="db-chart-card">
            <Skeleton variant="text" width={160} height={20} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width={120} height={14} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" width="100%" height={height} sx={{ borderRadius: '8px' }} />
        </div>
    );
}

// ── Table skeleton ─────────────────────────────────────────────────
function TableSkeleton({ rows = 6 }: { rows?: number }) {
    return (
        <div className="db-table-card">
            <div className="db-table-card-header">
                <Skeleton variant="text" width={160} height={22} />
            </div>
            <Box sx={{ px: 2, pb: 2 }}>
                {Array.from({ length: rows }).map((_, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5, borderBottom: i < rows - 1 ? '1px solid #f9fafb' : 'none' }}>
                        <Skeleton variant="rounded" width={36} height={36} sx={{ borderRadius: '8px', flexShrink: 0 }} />
                        <Box sx={{ flex: 1 }}>
                            <Skeleton variant="text" width="55%" height={15} />
                            <Skeleton variant="text" width="30%" height={12} />
                        </Box>
                        <Skeleton variant="text" width={60} height={15} />
                        <Skeleton variant="text" width={50} height={15} />
                        <Skeleton variant="text" width={40} height={15} />
                        <Skeleton variant="rounded" width={70} height={22} sx={{ borderRadius: '20px' }} />
                    </Box>
                ))}
            </Box>
        </div>
    );
}

// ── Main page ──────────────────────────────────────────────────────
export default function DashboardPage() {
    const { mode } = useThemeMode();
    const [products, setProducts] = useState<Product[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetch(DASHBOARD_API.PRODUCTS_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                return res.json() as Promise<ProductApiResponse>;
            })
            .then((data) => {
                if (!cancelled) {
                    setProducts(data.products);
                    setTotal(data.total);
                    setLoading(false);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : DASHBOARD_API.FETCH_ERROR);
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, []);

    // ── Derived stats ──────────────────────────────────────────────
    const stats = useMemo(() => {
        if (!products.length) return null;
        const totalStock = products.reduce((a, p) => a + p.stock, 0);
        const avgRating = (products.reduce((a, p) => a + p.rating, 0) / products.length).toFixed(2);
        const avgDiscount = (products.reduce((a, p) => a + p.discountPercentage, 0) / products.length).toFixed(1);
        return { totalStock, avgRating, avgDiscount };
    }, [products]);

    // ── Pie: products by category (top 5 + "Other") ───────────────
    const pieData = useMemo(() => {
        const map: Record<string, number> = {};
        products.forEach((p) => { map[p.category] = (map[p.category] ?? 0) + 1; });
        const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
        const top5 = sorted.slice(0, 5);
        const otherCount = sorted.slice(5).reduce((a, [, v]) => a + v, 0);
        if (otherCount > 0) top5.push(['Other', otherCount]);
        return {
            labels: top5.map(([k]) => k.charAt(0).toUpperCase() + k.slice(1)),
            series: top5.map(([, v]) => v),
        };
    }, [products]);

    // ── Line: avg price per category (top 6) ──────────────────────
    const lineData = useMemo(() => {
        const map: Record<string, { sum: number; count: number }> = {};
        products.forEach((p) => {
            if (!map[p.category]) map[p.category] = { sum: 0, count: 0 };
            map[p.category].sum += p.price;
            map[p.category].count += 1;
        });
        const entries = Object.entries(map)
            .map(([cat, { sum, count }]) => ({ cat, avg: +(sum / count).toFixed(2) }))
            .sort((a, b) => b.avg - a.avg)
            .slice(0, 8);
        return {
            categories: entries.map((e) => e.cat.charAt(0).toUpperCase() + e.cat.slice(1)),
            avgs: entries.map((e) => e.avg),
        };
    }, [products]);

    // ── ApexCharts options ─────────────────────────────────────────
    const lineOptions: ApexOptions = {
        chart: { type: 'bar', toolbar: { show: false }, fontFamily: 'Inter, Roboto, system-ui, sans-serif' },
        colors: [CHART_COLORS.PRIMARY],
        plotOptions: { bar: { borderRadius: 6, columnWidth: '52%' } },
        xaxis: {
            categories: lineData.categories,
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { colors: CHART_COLORS.AXIS_LABEL, fontSize: '11px' } },
        },
        yaxis: {
            labels: {
                style: { colors: CHART_COLORS.AXIS_LABEL, fontSize: '12px' },
                formatter: (v) => `$${v}`,
            },
        },
        grid: { borderColor: CHART_COLORS.GRID_LINE, strokeDashArray: 4 },
        dataLabels: { enabled: false },
        tooltip: { theme: mode, y: { formatter: (v) => `$${v}` } },

        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.2, opacityFrom: 1, opacityTo: 0.75 },
        },
    };

    const lineSeries = [{ name: DASHBOARD_LABELS.SERIES_AVG_PRICE, data: lineData.avgs }];

    const pieOptions: ApexOptions = {
        chart: { type: 'donut', fontFamily: 'Inter, Roboto, system-ui, sans-serif' },
        labels: pieData.labels,
        colors: [...CHART_COLORS.PIE_PALETTE],
        legend: { position: 'bottom', labels: { colors: CHART_COLORS.LEGEND_LABEL }, markers: { size: 7 } },
        dataLabels: {
            enabled: true,
            formatter: (_val, opts) => `${opts.w.globals.series[opts.seriesIndex]}`,
            style: { fontSize: '12px', fontWeight: 600 },
            dropShadow: { enabled: false },
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '62%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: DASHBOARD_LABELS.DONUT_CENTER_LABEL,
                            fontSize: '13px',
                            fontWeight: 600,
                            color: CHART_COLORS.DONUT_CENTER_COLOR,
                            formatter: () => `${products.length}`,
                        },
                    },
                },
            },
        },
        stroke: { width: 2, colors: [CHART_COLORS.DONUT_STROKE] },
        tooltip: { theme: mode, y: { formatter: (v) => `${v} products` } },
    };

    return (
        <div className="db-page">
            <div className="db-header">
                <h1>{DASHBOARD_LABELS.PAGE_TITLE}</h1>
                <p>
                    {loading
                        ? DASHBOARD_LABELS.LOADING_SUBTITLE
                        : error
                            ? DASHBOARD_LABELS.ERROR_SUBTITLE
                            : dashboardSubtitle(products.length, total)}
                </p>
            </div>

            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error} {DASHBOARD_LABELS.ERROR_HINT}
                </Alert>
            )}

            <div className="db-stats">
                {loading ? (
                    Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
                ) : stats ? (
                    <>
                        <StatCard label={DASHBOARD_LABELS.STAT_PRODUCTS_LABEL} value={String(products.length)} sub={DASHBOARD_LABELS.STAT_PRODUCTS_SUB(total)} icon={<InventoryIcon fontSize="small" />} color="blue" />
                        <StatCard label={DASHBOARD_LABELS.STAT_STOCK_LABEL} value={stats.totalStock.toLocaleString()} sub={DASHBOARD_LABELS.STAT_STOCK_SUB} icon={<StockIcon fontSize="small" />} color="green" />
                        <StatCard label={DASHBOARD_LABELS.STAT_RATING_LABEL} value={stats.avgRating} sub={DASHBOARD_LABELS.STAT_RATING_SUB} icon={<StarIcon fontSize="small" />} color="amber" />
                        <StatCard label={DASHBOARD_LABELS.STAT_DISCOUNT_LABEL} value={`${stats.avgDiscount}%`} sub={DASHBOARD_LABELS.STAT_DISCOUNT_SUB} icon={<DiscountIcon fontSize="small" />} color="purple" />
                    </>
                ) : null}
            </div>

            <div className="db-charts">
                {loading ? (
                    <>
                        <ChartSkeleton height={260} />
                        <ChartSkeleton height={260} />
                    </>
                ) : !error && (
                    <>
                        <div className="db-chart-card">
                            <div className="db-chart-header">
                                <div>
                                    <p className="db-chart-title">{DASHBOARD_LABELS.CHART_BAR_TITLE}</p>
                                    <p className="db-chart-subtitle">{DASHBOARD_LABELS.CHART_BAR_SUBTITLE}</p>
                                </div>
                            </div>
                            <ReactApexChart options={lineOptions} series={lineSeries} type="bar" height={260} />
                        </div>

                        <div className="db-chart-card">
                            <div className="db-chart-header">
                                <div>
                                    <p className="db-chart-title">{DASHBOARD_LABELS.CHART_PIE_TITLE}</p>
                                    <p className="db-chart-subtitle">{DASHBOARD_LABELS.CHART_PIE_SUBTITLE}</p>
                                </div>
                            </div>
                            {pieData.series.length > 0 && (
                                <ReactApexChart options={pieOptions} series={pieData.series} type="donut" height={260} />
                            )}
                        </div>
                    </>
                )}
            </div>

            {loading ? (
                <TableSkeleton rows={8} />
            ) : !error && (
                <div className="db-table-card">
                    <div className="db-table-card-header">
                        <h2>{DASHBOARD_LABELS.TABLE_CATALOGUE_TITLE}</h2>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{products.length} {DASHBOARD_LABELS.TABLE_ITEM_COUNT_LABEL}</span>
                    </div>
                    <div className="db-table-scroll">
                        <table className="db-table">
                            <thead>
                                <tr>
                                    {DASHBOARD_LABELS.TABLE_HEADERS.map((h) => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((p) => (
                                    <tr key={p.id}>
                                        <td>
                                            <div className="db-product-cell">
                                                <img src={p.thumbnail} alt={p.title} className="db-product-thumb" />
                                                <div>
                                                    <div className="db-product-name">{p.title}</div>
                                                    <div className="db-product-brand">{p.brand ?? '—'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                                        <td>${p.price.toFixed(2)}</td>
                                        <td style={{ color: '#10b981', fontWeight: 600 }}>−{p.discountPercentage.toFixed(1)}%</td>
                                        <td>{p.stock}</td>
                                        <td><RatingCell value={p.rating} /></td>
                                        <td><span className={badgeClass(p.availabilityStatus)}>{p.availabilityStatus}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
