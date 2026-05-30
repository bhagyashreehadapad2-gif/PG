import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockPGs } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { LayoutDashboard, Home, CheckCircle2, XCircle, AlertCircle, Plus } from 'lucide-react';

export function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [myPGs, setMyPGs] = useState(mockPGs.slice(0, 3)); // Mocking owner's PGs
    const [pendingApprovals, setPendingApprovals] = useState([
        { id: 'pending-1', name: 'Zest Co-Living', locality: 'Indiranagar', owner: 'Rahul K', trustScore: 82 },
        { id: 'pending-2', name: 'Elite Residency', locality: 'Gokulam', owner: 'Sujatha P', trustScore: 75 }
    ]);

    useEffect(() => {
        if (!user || user.role === 'TENANT') {
            navigate('/home');
        }
    }, [user, navigate]);

    if (!user || user.role === 'TENANT') return null;

    const isOwner = user?.role === 'OWNER';
    const isAdmin = user?.role === 'ADMIN';

    const effectiveRole = isAdmin ? 'ADMIN' : 'OWNER';

    return (
        <div style={{ padding: '1.5rem', background: '#f8fafc', minHeight: '100vh' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <LayoutDashboard size={28} color="#764ba2" />
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Management Center</h1>
            </div>

            {effectiveRole === 'OWNER' && (
                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>My Property Listings</h2>
                        <Button variant="primary" size="sm"><Plus size={16} /> Add PG</Button>
                    </div>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {myPGs.map(pg => (
                            <div key={pg.id} style={{ background: 'white', padding: '1rem', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontWeight: 600 }}>{pg.name}</h3>
                                    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{pg.locality}, {pg.city}</p>
                                    <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', display: 'flex', gap: '1rem' }}>
                                        <span>Beds: <strong>{pg.availableRooms}</strong></span>
                                        <span>Rent: <strong>₹{pg.rent}</strong></span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Button variant="outline" size="sm">Edit</Button>
                                    <Button variant="outline" size="sm" style={{ borderColor: '#764ba2', color: '#764ba2' }}>Manage Availability</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {effectiveRole === 'ADMIN' && (
                <section>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Awaiting Verification</h2>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {pendingApprovals.map(pg => (
                            <div key={pg.id} style={{ background: 'white', padding: '1.25rem', borderRadius: '20px', border: '1px solid #764ba2', position: 'relative' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{pg.name}</h3>
                                        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Locality: {pg.locality}</p>
                                        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Applicant: {pg.owner}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ background: '#fef3c7', color: '#d97706', padding: '4px 12px', borderRadius: '15px', fontSize: '0.75rem', fontWeight: 600 }}>
                                            Pending Audit
                                        </div>
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>AI Trust Index: <strong>{pg.trustScore}%</strong></div>
                                    </div>
                                </div>
                                <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem' }}>
                                    <Button variant="primary" style={{ flex: 1, background: '#16a34a' }} onClick={() => setPendingApprovals(p => p.filter(x => x.id !== pg.id))}>
                                        <CheckCircle2 size={16} /> Approve Listing
                                    </Button>
                                    <Button variant="outline" style={{ flex: 1, borderColor: '#dc2626', color: '#dc2626' }} onClick={() => setPendingApprovals(p => p.filter(x => x.id !== pg.id))}>
                                        <XCircle size={16} /> Reject
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {pendingApprovals.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                                <CheckCircle2 size={40} color="#16a34a" style={{ marginBottom: '1rem' }} />
                                <p>All clear! No pending approvals.</p>
                            </div>
                        )}
                    </div>

                    <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '2.5rem', marginBottom: '1rem' }}>Platform Health</h2>
                    <div style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <AlertCircle color="#764ba2" />
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>System Optimization</p>
                            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Live location metrics and trust ranking engine are operating at peak efficiency.</p>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
