import { Skeleton, Box } from '@mui/material';
import { Star as StarIcon, AddShoppingCart as AddIcon } from '@mui/icons-material';
import type { FakeStoreProduct } from '../types/fakestore';
import '../styles/products/product-style.css';

function StarRating({ rate, count }: { rate: number; count: number }) {
    return (
        <div className="pc-rating-row">
            <span className="pc-stars">
                <StarIcon />
                {rate.toFixed(1)}
            </span>
            <span className="pc-review-count">({count})</span>
        </div>
    );
}

interface ProductCardProps {
    product: FakeStoreProduct;
    onAdd?: (product: FakeStoreProduct) => void;
    onClick?: (product: FakeStoreProduct) => void;
}

export default function ProductCard({ product, onAdd, onClick }: ProductCardProps) {
    return (
        <div className="pc-card" onClick={() => onClick?.(product)}>
            <span className="pc-category-badge">{product.category}</span>

            <div className="pc-img-wrap">
                <img src={product.image} alt={product.title} loading="lazy" />
            </div>

            <div className="pc-body">
                <p className="pc-title">{product.title}</p>
                <StarRating rate={product.rating.rate} count={product.rating.count} />
            </div>

            <div className="pc-footer">
                <span className="pc-price">${product.price.toFixed(2)}</span>
                <button
                    className="pc-add-btn"
                    onClick={(e) => { e.stopPropagation(); onAdd?.(product); }}
                    aria-label={`Add ${product.title} to cart`}
                >
                    <AddIcon sx={{ fontSize: 15 }} />
                    Add
                </button>
            </div>
        </div>
    );
}

export function ProductCardSkeleton() {
    return (
        <div className="pc-skeleton">
            <Skeleton variant="rectangular" width="100%" height={200} sx={{ bgcolor: '#f3f4f6' }} />
            <Box sx={{ p: '14px 16px 14px' }}>
                <Skeleton variant="text" width="90%" height={16} sx={{ mb: 0.5 }} />
                <Skeleton variant="text" width="65%" height={16} sx={{ mb: 1.5 }} />
                <Skeleton variant="rounded" width={80} height={22} sx={{ borderRadius: '20px', mb: 1.5 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Skeleton variant="text" width={60} height={24} />
                    <Skeleton variant="rounded" width={72} height={32} sx={{ borderRadius: '8px' }} />
                </Box>
            </Box>
        </div>
    );
}
