export const DASHBOARD_LABELS = {
    PAGE_TITLE: 'Dashboard',
    LOADING_SUBTITLE: 'Loading your product data…',
    ERROR_SUBTITLE: 'Something went wrong while loading.',
    ERROR_HINT: '— Please check your connection and refresh the page.',

    STAT_PRODUCTS_LABEL: 'Total Products',
    STAT_PRODUCTS_SUB: (total: number) => `${total} in full catalogue`,
    STAT_STOCK_LABEL: 'Total Stock',
    STAT_STOCK_SUB: 'Units in inventory',
    STAT_RATING_LABEL: 'Avg. Rating',
    STAT_RATING_SUB: 'Customer satisfaction',
    STAT_DISCOUNT_LABEL: 'Avg. Discount',
    STAT_DISCOUNT_SUB: 'Applied across catalogue',

    CHART_BAR_TITLE: 'Avg Price by Category',
    CHART_BAR_SUBTITLE: 'Top 8 categories by average price',
    CHART_PIE_TITLE: 'Products by Category',
    CHART_PIE_SUBTITLE: 'Distribution across top categories',

    SERIES_AVG_PRICE: 'Avg Price',
    DONUT_CENTER_LABEL: 'Products',

    TABLE_CATALOGUE_TITLE: 'Product Catalogue',
    TABLE_ITEM_COUNT_LABEL: 'items',
    TABLE_HEADERS: ['Product', 'Category', 'Price', 'Discount', 'Stock', 'Rating', 'Status'],
} as const;

export const DASHBOARD_API = {
    PRODUCTS_URL: 'https://dummyjson.com/products?limit=30',
    FETCH_ERROR: 'Failed to fetch products.',
} as const;

export const CHART_COLORS = {
    PRIMARY: '#1976d2',
    PIE_PALETTE: ['#1976d2', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#6b7280'],
    AXIS_LABEL: '#9ca3af',
    GRID_LINE: '#f3f4f6',
    LEGEND_LABEL: '#6b7280',
    DONUT_CENTER_COLOR: '#6b7280',
    DONUT_STROKE: '#fff',
} as const;

export const dashboardSubtitle = (loaded: number, total: number) =>
    `Showing ${loaded} of ${total} products from the catalogue.`;
