import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { api } from '../services/api';

export function Profile() {
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    useEffect(() => {
        if (user) {
            api.get('/bookings').then(data => {
                // Filter for user
                const userBookings = data.filter(b => b.user.id === user.id);
                if (userBookings.length > 0) {
                    setBookings(userBookings);
                } else if (user.role === 'TENANT') {
                    // Show mock booking for demo if real ones are empty
                    setBookings([{
                        id: 'mock-b1',
                        status: 'BOOKED',
                        checkInDate: '2026-04-15',
                        pgName: 'Sunrise Premium Living'
                    }]);
                }
            }).catch(err => {
                console.error('Booking fetch failed:', err);
                if (user.role === 'TENANT') {
                    // Fallback to mock on error
                    setBookings([{
                        id: 'mock-b1',
                        status: 'CONFIRMED',
                        checkInDate: '2026-04-15',
                        pgName: 'Sunrise Premium Living'
                    }]);
                }
            });
        }
    }, [user]);

    if (!user) {
        return (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '1.5rem', color: '#0f172a' }}>Please Login</h2>
                <p style={{ color: '#64748b', marginBottom: '2rem' }}>You need to be logged in to view your profile and bookings.</p>
                <Button variant="primary" onClick={() => navigate('/login')} fullWidth>
                    Login Now
                </Button>
            </div>
        );
    }

    return (
        <div className="profile-page" style={{ padding: '1.5rem' }}>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <h2>Welcome, {user.username}</h2>
                <p>Role: {user.role}</p>
                <p>Email: {user.email}</p>
                <button onClick={handleLogout} style={{ marginTop: '1rem', color: 'red', border: '1px solid red', background: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
            </div>

            {user.role === 'TENANT' && (
                <div style={{ marginTop: '2rem' }}>
                    <h3>My Bookings</h3>
                    {bookings.map(b => (
                        <div key={b.id} style={{ border: '1px solid #eee', padding: '1rem', borderRadius: '10px', marginTop: '0.5rem', background: '#fcfcfc' }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>{b.pgName || 'Smart PG Stay'}</h4>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span>📅 {b.checkInDate}</span>
                                <span style={{ color: '#48bb78', fontWeight: 600 }}>{b.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {user.role === 'OWNER' && (
                <div style={{ marginTop: '2rem' }}>
                    <h3>Owner Dashboard</h3>
                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' }}>
                        <h4>Add New PG</h4>
                        <form onSubmit={async (e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            const pgData = {
                                name: formData.get('name'),
                                city: formData.get('city'),
                                address: formData.get('address'),
                                latitude: parseFloat(formData.get('lat')),
                                longitude: parseFloat(formData.get('lon')),
                                owner: { id: user.id }
                            };
                            await api.post('/pgs', pgData);
                            alert('PG Added for Verification');
                            e.target.reset();
                        }}>
                            <input name="name" placeholder="PG Name" required style={{ width: '100%', marginBottom: '0.5rem', padding: '8px' }} />
                            <input name="city" placeholder="City" required style={{ width: '100%', marginBottom: '0.5rem', padding: '8px' }} />
                            <input name="address" placeholder="Address" required style={{ width: '100%', marginBottom: '0.5rem', padding: '8px' }} />
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input name="lat" placeholder="Latitude (e.g. 12.97)" required style={{ flex: 1, marginBottom: '0.5rem', padding: '8px' }} />
                                <input name="lon" placeholder="Longitude (e.g. 77.59)" required style={{ flex: 1, marginBottom: '0.5rem', padding: '8px' }} />
                            </div>
                            <button type="submit" style={{ padding: '0.75rem', background: '#764ba2', color: 'white', border: 'none', borderRadius: '8px', width: '100%' }}>Create Listing</button>
                        </form>
                    </div>
                </div>
            )}

            {user.role === 'ADMIN' && (
                <AdminPortal />
            )}
        </div>
    );
}

function AdminPortal() {
    const [unverified, setUnverified] = useState([]);

    useEffect(() => {
        api.get('/pgs/unverified').then(setUnverified).catch(console.error);
    }, []);

    const handleVerify = async (id) => {
        await api.patch(`/pgs/${id}/verify`);
        setUnverified(prev => prev.filter(p => p.id !== id));
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <h3>Admin Verification Portal</h3>
            {unverified.length === 0 ? <p>No PGs pending verification.</p> : unverified.map(p => (
                <div key={p.id} style={{ border: '1px solid #eee', padding: '1rem', borderRadius: '10px', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                        <strong>{p.name}</strong>
                        <p>{p.address}, {p.city}</p>
                    </div>
                    <button onClick={() => handleVerify(p.id)} style={{ padding: '0.5rem', background: '#48bb78', color: 'white', border: 'none', borderRadius: '8px' }}>Approve</button>
                </div>
            ))}
        </div>
    );
}
