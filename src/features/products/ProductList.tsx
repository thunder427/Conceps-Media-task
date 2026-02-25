import { useState, useEffect, useMemo } from 'react';
import { Alert } from '@mui/material';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard';
import ProductDetailModal from '../../components/ProductDetailModal';
import type { FakeStoreProduct } from '../../types/fakestore';
import '../../styles/products/product-style.css';

const SKELETON_COUNT = 12;

export default function ProductList() {
    const [products, setProducts] = useState<FakeStoreProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

    // ── Fetch ──────────────────────────────────────────────────────
    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetch('https://fakestoreapi.com/products')
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
                return res.json() as Promise<FakeStoreProduct[]>;
            })
            .then((data) => {
                if (!cancelled) {
                    setProducts(data);
                    setLoading(false);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Failed to fetch products.');
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, []);

    // ── Categories ─────────────────────────────────────────────────
    const categories = useMemo(() => {
        const cats = Array.from(new Set(products.map((p) => p.category)));
        return ['all', ...cats];
    }, [products]);

    // ── Filtered list ──────────────────────────────────────────────
    const filtered = useMemo(() => {
        if (activeCategory === 'all') return products;
        return products.filter((p) => p.category === activeCategory);
    }, [products, activeCategory]);

    // ── Handlers ───────────────────────────────────────────────────
    const handleCardClick = (product: FakeStoreProduct) => {
        setSelectedProductId(product.id);
    };

    const handleAdd = (product: FakeStoreProduct) => {
        // TODO: wire to cart state / API
        console.log('Added to cart:', product.title);
    };

    return (
        <div className="pl-page">
            <div className="pl-header">
                <h1>All Products</h1>
                <p>Browse and manage your product catalogue.</p>
            </div>

            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error} — Please check your connection and try again.
                </Alert>
            )}

            {!loading && !error && (
                <div className="pl-toolbar">
                    <p className="pl-result-count">
                        Showing <strong>{filtered.length}</strong> of <strong>{products.length}</strong> products
                    </p>
                    <div className="pl-filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`pl-category-chip${activeCategory === cat ? ' active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="pl-grid">
                {loading
                    ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                        <ProductCardSkeleton key={i} />
                    ))
                    : !error && filtered.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAdd={handleAdd}
                            onClick={handleCardClick}
                        />
                    ))}
            </div>

            <ProductDetailModal
                productId={selectedProductId}
                open={selectedProductId !== null}
                onClose={() => setSelectedProductId(null)}
                onAddToCart={handleAdd}
            />
        </div>
    );
}
