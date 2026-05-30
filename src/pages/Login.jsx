import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Auth.css';

export function Login() {
    const [form, setForm] = useState({ username: '', password: '', role: 'TENANT' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userData = await api.post('/auth/login', {
                username: form.username,
                password: form.password
            });
            login(userData);

            // Redirect based on role returned from backend
            if (userData.role === 'OWNER') navigate('/dashboard');
            else if (userData.role === 'ADMIN') navigate('/dashboard');
            else navigate('/home');
        } catch (err) {
            setError(err.message || 'Invalid credentials');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Login to Smart PG</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                    <div className="role-selector" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                        <label style={{ fontSize: '0.85rem', color: '#64748b', display: 'block', marginBottom: '4px' }}>Login as:</label>
                        <select
                            value={form.role}
                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                        >
                            <option value="TENANT">Tenant (Discovery & Booking)</option>
                            <option value="OWNER">PG Owner (Listings Management)</option>
                            <option value="ADMIN">System Admin (Approvals & Audits)</option>
                        </select>
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit">Login</button>
                    <p onClick={() => navigate('/register')}>Don't have an account? Register</p>
                </form>
            </div>
        </div>
    );
}
