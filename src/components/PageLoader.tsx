import '../styles/components/page-loader.css';

/** Shown by Suspense while a lazy route chunk is being fetched. */
export default function PageLoader() {
    return (
        <div className="page-loader" aria-label="Loading page…">
            <div className="page-loader-spinner" />
        </div>
    );
}
