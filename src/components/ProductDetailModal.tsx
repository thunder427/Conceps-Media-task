import { useState, useEffect } from 'react';
import { Modal, Skeleton, Alert, Box } from '@mui/material';
import { Close as CloseIcon, AddShoppingCart as AddIcon } from '@mui/icons-material';
import type { FakeStoreProduct } from '../types/fakestore';
import '../styles/products/product-modal.css';

function StarRow({ rate, count }: { rate: number; count: number }) {
    const full = Math.round(rate);
    return (
        <span className="pdm-stars">
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ color: i < full ? '#f59e0b' : '#e5e7eb', fontSize: '1rem' }}>★</span>
            ))}
            <span className="pdm-stars-count">{rate.toFixed(1)} ({count} reviews)</span>
        </span>
    );
}

function ModalSkeleton() {
    return (
        <Box sx={{ p: '0 20px 20px' }}>
            <Skeleton variant="rounded" width="100%" height={240}
                sx={{ borderRadius: '12px', my: 2, bgcolor: '#f3f4f6' }} />
            <Skeleton variant="text" width="90%" height={22} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width="70%" height={22} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="100%" height={14} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width="95%" height={14} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width="80%" height={14} sx={{ mb: 2.5 }} />
            {Array.from({ length: 4 }).map((_, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                    <Skeleton variant="text" width={80} height={16} sx={{ flexShrink: 0 }} />
                    <Skeleton variant="rounded" width={i === 0 ? 70 : 120} height={i === 0 ? 22 : 16}
                        sx={{ borderRadius: i === 0 ? '20px' : '4px' }} />
                </Box>
            ))}
            <Skeleton variant="rectangular" width="100%" height={1} sx={{ my: 2, bgcolor: '#f3f4f6' }} />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Skeleton variant="text" width={90} height={36} />
            </Box>
        </Box>
    );
}

interface ProductDetailModalProps {
    productId: number | null;
    open: boolean;
    onClose: () => void;
    onAddToCart?: (product: FakeStoreProduct) => void;
}

export default function ProductDetailModal({
    productId,
    open,
    onClose,
    onAddToCart,
}: ProductDetailModalProps) {
    const [product, setProduct] = useState<FakeStoreProduct | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!open || productId === null) return;

        let cancelled = false;
        setLoading(true);
        setError(null);
        setProduct(null);

        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                return res.json() as Promise<FakeStoreProduct>;
            })
            .then((data) => {
                if (!cancelled) {
                    setProduct(data);
                    setLoading(false);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Failed to load product details.');
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, [open, productId]);

    const sku = product
        ? `SKU-${String(product.id).padStart(3, '0')}-${product.category.slice(0, 3).toUpperCase()}`
        : '';

    return (
        <Modal
            open={open}
            onClose={onClose}
            disableScrollLock
            slotProps={{ backdrop: { style: { background: 'transparent' } } }}
        >
            <div className="pdm-backdrop" onClick={onClose}>
                <div className="pdm-panel" onClick={(e) => e.stopPropagation()}>

                    <div className="pdm-header">
                        <h2>Product Details</h2>
                        <button className="pdm-close-btn" onClick={onClose} aria-label="Close">
                            <CloseIcon sx={{ fontSize: 16 }} />
                        </button>
                    </div>

                    {loading && <ModalSkeleton />}

                    {error && !loading && (
                        <Box sx={{ p: 3 }}>
                            <Alert severity="error" sx={{ borderRadius: 2 }}>
                                {error} — Please try again.
                            </Alert>
                        </Box>
                    )}

                    {product && !loading && !error && (
                        <div className="pdm-body">
                            <div className="pdm-image-wrap">
                                <img src={product.image} alt={product.title} />
                            </div>

                            <h3 className="pdm-title">{product.title}</h3>

                            <p className="pdm-description">{product.description}</p>

                            <div className="pdm-details">
                                <div className="pdm-detail-row">
                                    <span className="pdm-detail-label">Availability</span>
                                    <span className="pdm-badge-stock">In Stock</span>
                                </div>
                                <div className="pdm-detail-row">
                                    <span className="pdm-detail-label">SKU</span>
                                    <span className="pdm-detail-value">{sku}</span>
                                </div>
                                <div className="pdm-detail-row">
                                    <span className="pdm-detail-label">Category</span>
                                    <span className="pdm-detail-value" style={{ textTransform: 'capitalize' }}>
                                        {product.category}
                                    </span>
                                </div>
                                <div className="pdm-detail-row">
                                    <span className="pdm-detail-label">Rating</span>
                                    <StarRow rate={product.rating.rate} count={product.rating.count} />
                                </div>
                            </div>

                            <div className="pdm-divider" />

                            <div className="pdm-price-row">
                                <span className="pdm-price">${product.price.toFixed(2)}</span>
                            </div>
                        </div>
                    )}

                    <div className="pdm-footer">
                        <button
                            className="pdm-add-btn"
                            disabled={loading || !!error || !product}
                            style={{ opacity: loading || !!error || !product ? 0.5 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                            onClick={() => { if (product) { onAddToCart?.(product); onClose(); } }}
                        >
                            <AddIcon sx={{ fontSize: 18 }} />
                            {loading ? 'Loading…' : 'Add to Cart'}
                        </button>
                    </div>

                </div>
            </div>
        </Modal>
    );
}
