import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Home, Calendar, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Header } from '../components/layout/Header';

export function Bookings() {
    const navigate = useNavigate();

    const mockBookings = [
        { id: 'BK-101', tenant: 'Arjun Mehta', pg: 'City Hostel', date: '2026-04-05', amount: '₹6,558', status: 'Confirmed' },
        { id: 'BK-102', tenant: 'Sneha Rao', pg: 'Elite Residency', date: '2026-04-03', amount: '₹8,200', status: 'Confirmed' },
        { id: 'BK-103', tenant: 'Rahul Kumar', pg: 'Modern Plaza', date: '2026-03-28', amount: '₹4,730', status: 'Completed' }
    ];

    return (
        <div className="pg-page-container" style={{ paddingBottom: '70px', background: '#f8fafc', minHeight: '100vh' }}>
            <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid #e2e8f0', background: 'white' }}>
                <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
                    <ArrowLeft size={24} color="#0f172a" />
                </button>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>Recent Bookings</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {mockBookings.map(bk => (
                        <div key={bk.id} style={{ background: 'white', padding: '1.25rem', borderRadius: '20px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ background: '#4f46e510', padding: '0.5rem', borderRadius: '12px' }}>
                                        <User size={20} color="#4f46e5" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{bk.tenant}</h3>
                                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Booking ID: {bk.id}</p>
                                    </div>
                                </div>
                                <div style={{ background: bk.status === 'Confirmed' ? '#f0fdf4' : '#f1f5f9', color: bk.status === 'Confirmed' ? '#16a34a' : '#64748b', padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {bk.status === 'Confirmed' && <CheckCircle2 size={12} />}
                                    {bk.status}
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0', padding: '1rem 0', borderTop: '1px dashed #f1f5f9', borderBottom: '1px dashed #f1f5f9' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#475569' }}>
                                    <Home size={16} />
                                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bk.pg}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#475569' }}>
                                    <Calendar size={16} />
                                    <span>{bk.date}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CreditCard size={18} color="#64748b" />
                                    <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{bk.amount}</span>
                                </div>
                                <Button variant="outline" size="sm">Details</Button>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '2.5rem', textAlign: 'center', padding: '2rem', background: '#f1f5f9', borderRadius: '24px', border: '2px dashed #e2e8f0' }}>
                    <h4 style={{ fontWeight: 600, color: '#475569' }}>Need more details?</h4>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Access full financial reports and tenant identities in the main Management Center.</p>
                    <Button variant="primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/dashboard')}>Open Management Center</Button>
                </div>
            </div>
        </div>
    );
}
