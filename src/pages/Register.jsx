import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Auth.css';

export function Register() {
    const [form, setForm] = useState({ username: '', email: '', password: '', role: 'TENANT' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userData = await api.post('/auth/register', form);
            login(userData);

            if (userData.role === 'OWNER') navigate('/dashboard');
            else navigate('/home');
        } catch (err) {
            setError(err.message || 'Registration failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Join Smart PG</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                    <select
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                    >
                        <option value="TENANT">Tenant</option>
                        <option value="OWNER">PG Owner</option>
                    </select>
                    {error && <p className="error">{error}</p>}
                    <button type="submit">Register</button>
                    <p onClick={() => navigate('/login')}>Already have an account? Login</p>
                </form>
            </div>
        </div>
    );
}
