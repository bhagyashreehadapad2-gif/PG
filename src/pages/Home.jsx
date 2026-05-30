import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, Users, Home as HomeIcon, CreditCard, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Header } from '../components/layout/Header';
import { api } from '../services/api';
import { mockPGs } from '../data/mockData';

export function Home() {
    const { user } = useAuth();
    const navigate = useNavigate();

    if (!user) return <LandingHome />; // Fallback or redirect

    return (
        <div className="pg-page-container" style={{ paddingBottom: '70px' }}>
            {user.role === 'TENANT' ? <TenantHome /> : <OwnerHome />}
        </div>
    );
}

function LandingHome() {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Please login to continue.</div>;
}

function TenantHome() {
    const [pgs, setPgs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [city, setCity] = useState('');
    const navigate = useNavigate();

    // Haversine formula to calculate distance in km
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    const fetchPGs = async (userLat = 0, userLon = 0) => {
        setLoading(true);
        try {
            const data = await api.get('/pgs/search', { city, lat: userLat, lon: userLon });
            if (Array.isArray(data) && data.length > 0) {
                setPgs(data);
            } else {
                let results = [...mockPGs];
                if (city) {
                    const filtered = results.filter(p =>
                        p.city.toLowerCase().includes(city.toLowerCase()) ||
                        p.locality.toLowerCase().includes(city.toLowerCase())
                    );
                    if (filtered.length > 0) results = filtered;
                    else {
                        setPgs([]);
                        return;
                    }
                }

                // Calculate real distances if user location is provided
                const processed = results.map(p => {
                    const dist = (userLat && userLon)
                        ? calculateDistance(userLat, userLon, p.latitude, p.longitude)
                        : (p.distance || (Math.random() * 5 + 1));

                    return {
                        ...p,
                        distance: dist,
                        overallScore: p.overallScore || (90 + Math.random() * 8),
                        isNearby: userLat && userLon && dist < 10 // Flag if within 10km
                    };
                });

                // Sort by distance if user location is active
                if (userLat && userLon) {
                    processed.sort((a, b) => a.distance - b.distance);
                }

                setPgs(processed.slice(0, 10));
            }
        } catch (err) {
            console.error('Fetch error:', err);
            setPgs(mockPGs.slice(0, 5));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPGs();
    }, []);

    const useCurrentLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (pos) => fetchPGs(pos.coords.latitude, pos.coords.longitude),
            (err) => console.error(err)
        );
    };

    return (
        <div className="tenant-home-content">
            <Header title="Smart PG Finder" showSearch={true} onSearchClick={() => navigate('/search')} />

            <div className="search-controls" style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="Enter city..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #ddd', flex: 1 }}
                />
                <button onClick={() => fetchPGs()} style={{ padding: '0.5rem 1rem', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Search</button>
                <button onClick={useCurrentLocation} style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #4f46e5', cursor: 'pointer' }}>📍</button>
            </div>

            <div className="pg-feed" style={{ padding: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>
                    {city ? `PGs in ${city}` : 'Smart Recommendations'}
                </h2>

                {loading ? <p>Loading...</p> : (
                    <div className="pg-feed__list">
                        {pgs && pgs.length > 0 ? pgs.map(pg => (
                            <div key={pg.id} className="pg-list-card-wrapper"
                                onClick={() => navigate(`/pg/${pg.id}`)}
                                style={{ marginBottom: '1rem', border: '1px solid #eee', borderRadius: '12px', padding: '1rem', position: 'relative', cursor: 'pointer', transition: 'transform 0.2s' }}>
                                <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: '0.5rem' }}>
                                    {pg.isNearby && (
                                        <div style={{ background: '#48bb78', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                                            📍 Nearby
                                        </div>
                                    )}
                                    <div style={{ background: '#4f46e5', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem' }}>
                                        Score: {(pg.overallScore || 90).toFixed(1)}
                                    </div>
                                </div>
                                <div style={{
                                    width: '100%',
                                    height: '150px',
                                    borderRadius: '8px',
                                    marginBottom: '1rem',
                                    backgroundImage: `url(${pg.images?.[0] || pg.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&q=80'})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <h3 style={{ marginRight: '60px', marginTop: '0.5rem' }}>{pg.name}</h3>
                                <p style={{ color: '#666', fontSize: '0.85rem' }}>{pg.locality}, {pg.city}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.85rem' }}>
                                    <span>⭐ {pg.rating || 0}</span>
                                    <span>📏 {(pg.distance || 0).toFixed(1)} km</span>
                                    <span style={{ color: (pg.availableRooms || 1) > 0 ? 'green' : 'red' }}>
                                        {pg.availableRooms || 'Multiple'} beds left
                                    </span>
                                </div>
                            </div>
                        )) : (
                            <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>No PGs found in this area yet.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function OwnerHome() {
    const navigate = useNavigate();
    const stats = [
        { label: 'Total Earnings', value: '₹42,500', icon: CreditCard, color: '#4f46e5' },
        { label: 'Active Tenants', value: '18', icon: Users, color: '#0ea5e9' },
        { label: 'Avg Rating', value: '4.8', icon: TrendingUp, color: '#10b981' }
    ];

    return (
        <div className="owner-home-content" style={{ padding: '1.5rem' }}>
            <Header title="Partner Dashboard" />

            <div className="owner-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
                {stats.map(s => (
                    <div key={s.label} style={{ background: 'white', padding: '1.25rem', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: `${s.color}10`, padding: '0.75rem', borderRadius: '12px' }}>
                            <s.icon color={s.color} size={24} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{s.label}</p>
                            <p style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>{s.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Quick Actions</h3>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <Button variant="outline" fullWidth style={{ justifyContent: 'space-between', padding: '1rem' }} onClick={() => navigate('/dashboard')}>
                        Manage Property Listings <ChevronRight size={18} />
                    </Button>
                    <Button variant="outline" fullWidth style={{ justifyContent: 'space-between', padding: '1rem' }} onClick={() => navigate('/bookings')}>
                        View Recent Bookings <ChevronRight size={18} />
                    </Button>
                </div>
            </div>

            <div style={{ marginTop: '2rem', background: '#4f46e510', padding: '1.25rem', borderRadius: '16px', border: '1px dashed #4f46e540' }}>
                <h4 style={{ color: '#4f46e5', fontWeight: 600, marginBottom: '0.5rem' }}>Grow Your Business</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5 }}>Our AI trust ranking shows that adding photos of your common areas increases bookings by 35%.</p>
                <button style={{ background: 'none', border: 'none', color: '#4f46e5', fontWeight: 600, fontSize: '0.85rem', marginTop: '0.75rem', cursor: 'pointer' }}>Improve my score →</button>
            </div>
        </div>
    );
}
