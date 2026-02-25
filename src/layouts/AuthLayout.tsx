import { Outlet } from 'react-router-dom';
import '../styles/auth/auth-style.css';

export default function AuthLayout() {
    return (
        <div className="auth-layout" data-theme="light">
            <main className="auth-form-panel">
                <div className="auth-form-inner">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}