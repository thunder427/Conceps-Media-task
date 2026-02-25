import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import PageLoader from './components/PageLoader';

import SignIn from './features/auth/SignIn';
import SignUp from './features/auth/SignUp';
import OtpVerification from './features/auth/OtpVerification';

const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'));
const ProductList = lazy(() => import('./features/products/ProductList'));
const UsersPage = lazy(() => import('./features/users/UsersPage'));
const CreateUserPage = lazy(() => import('./features/users/CreateUserPage'));
const NotFoundPage = lazy(() => import('./features/NotFoundPage'));

function Lazy({ children }: { children: React.ReactNode }) {
    return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/signin" replace />,
    },
    {
        element: <AuthLayout />,
        children: [
            { path: '/signin', element: <SignIn /> },
            { path: '/signup', element: <SignUp /> },
            { path: '/verify-otp', element: <OtpVerification /> },
        ],
    },
    {
        element: <DashboardLayout />,
        children: [
            { path: '/dashboard', element: <Lazy><DashboardPage /></Lazy> },
            { path: '/dashboard/products', element: <Lazy><ProductList /></Lazy> },
            { path: '/dashboard/users', element: <Lazy><UsersPage /></Lazy> },
            { path: '/dashboard/users/create', element: <Lazy><CreateUserPage /></Lazy> },
        ],
    },
    {
        path: '*',
        element: <Lazy><NotFoundPage /></Lazy>,
    },
]);

export default router;
