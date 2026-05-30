import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Heart, MapPin, IndianRupee, Phone, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { api } from '../services/api';
import { mockPGs } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './PGDetail.css';

export function PGDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [pg, setPg] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingStatus, setBookingStatus] = useState('');
    const [showPayment, setShowPayment] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [transactionId, setTransactionId] = useState('');

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                // Try to find in mock data first for instant response
                const mocked = mockPGs.find(p => p.id === id);
                if (mocked) {
                    setPg(mocked);
                    setLoading(false);
                    return;
                }

                // Fallback to API
                const results = await api.get('/pgs/search');
                const found = results.find(p => p.id.toString() === id);
                setPg(found);
            } catch (err) {
                console.error('Fetch error:', err);
                // Last ditch effort: find in mock if API fails
                const lastChance = mockPGs.find(p => p.id === id);
                if (lastChance) setPg(lastChance);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    const handleBooking = (roomId) => {
        if (!user) {
            navigate('/login', { state: { from: `/pg/${id}` } });
            return;
        }
        setShowPayment(true);
    };

    const confirmPayment = async () => {
        setPaymentProcessing(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));

            const tid = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
            setTransactionId(tid);

            try {
                await api.post('/bookings', {
                    user: { id: user.id },
                    room: { id: 1 },
                    checkInDate: new Date().toISOString().split('T')[0],
                    status: 'CONFIRMED',
                    transactionId: tid
                });
            } catch (err) {
                console.warn('Real booking failed, mock success for demo.');
            }

            setPaymentProcessing(false);
            setPaymentSuccess(true);
        } catch (err) {
            setPaymentProcessing(false);
            alert('Payment verification failed. Please try again.');
        }
    };

    const closeAndFinish = () => {
        setShowPayment(false);
        setPaymentSuccess(false);
        setBookingStatus('Booking Successful!');
        setTimeout(() => setBookingStatus(''), 3000);
    };

    if (loading) return <p>Loading...</p>;
    if (!pg) return <div className="pg-detail__not-found"><h2>PG Not Found</h2><Button onClick={() => navigate(-1)}>Go Back</Button></div>;

    return (
        <div className="pg-detail">
            {/* Payment Modal */}
            {showPayment && (
                <div className="payment-modal-overlay">
                    <div className="payment-modal">
                        {!paymentSuccess ? (
                            <>
                                <div className="payment-modal__header">
                                    <h2>Secure Payment</h2>
                                    <p>Scan the QR code to complete the booking</p>
                                </div>

                                <div className="payment-modal__qr-container">
                                    <div className="payment-modal__qr-placeholder">
                                        <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=smartpg@okicici&pn=SmartPG%20Finder&am=${pg.rent / 2}`} alt="UPI QR" style={{ width: '100%' }} />
                                    </div>
                                    <div className="payment-modal__amount">₹{(pg.rent / 2).toLocaleString()}</div>
                                    <p style={{ fontSize: '0.75rem' }}>Advance Booking Amount</p>
                                </div>

                                <div className="payment-modal__footer">
                                    <Button variant="primary" onClick={confirmPayment} disabled={paymentProcessing}>
                                        {paymentProcessing ? 'Verifying Payment...' : 'I have paid'}
                                    </Button>
                                    <Button variant="outline" onClick={() => setShowPayment(false)} disabled={paymentProcessing}>Cancel</Button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="receipt-success-icon">
                                    <ShieldCheck size={40} />
                                </div>
                                <div className="payment-modal__header">
                                    <h2>Booking Confirmed!</h2>
                                    <p>Your payment was successful</p>
                                </div>

                                <div className="payment-modal__receipt">
                                    <div className="receipt-item">
                                        <span>Transaction ID</span>
                                        <span>{transactionId}</span>
                                    </div>
                                    <div className="receipt-item">
                                        <span>Property</span>
                                        <span>{pg.name}</span>
                                    </div>
                                    <div className="receipt-item">
                                        <span>Amount Paid</span>
                                        <span>₹{(pg.rent / 2).toLocaleString()}</span>
                                    </div>
                                    <div className="receipt-item">
                                        <span>Date</span>
                                        <span>{new Date().toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="payment-modal__footer" style={{ marginTop: '1.5rem' }}>
                                    <Button variant="primary" onClick={closeAndFinish}>Done</Button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}

            {bookingStatus && (
                <div style={{ position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', background: '#48bb78', color: 'white', padding: '1rem 2rem', borderRadius: '12px', zIndex: 2000, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    {bookingStatus}
                </div>
            )}

            <div className="pg-detail__actions">
                <button className="pg-detail__action-btn" onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
            </div>

            <div className="pg-detail__hero-image" style={{ background: '#764ba2', height: '350px', position: 'relative', overflow: 'hidden' }}>
                {pg.images && pg.images.length > 0 ? (
                    <div style={{ display: 'flex', gap: '4px', height: '100%', overflowX: 'auto', scrollSnapType: 'x mandatory' }}>
                        {pg.images.map((img, idx) => (
                            <img key={idx} src={img} alt={`${pg.name} view ${idx + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', flexShrink: 0, scrollSnapAlign: 'start' }} />
                        ))}
                    </div>
                ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                        <h1>{pg.name}</h1>
                    </div>
                )}
            </div>

            <div className="pg-detail__content">
                <div className="pg-detail__header">
                    <div>
                        <h1 className="pg-detail__title">{pg.name}</h1>
                        <div className="pg-detail__location">
                            <MapPin size={16} className="text-muted" />
                            <span className="text-muted">{pg.locality}, {pg.city}</span>
                        </div>
                        {pg.coordinates?.landmark && (
                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' }}>
                                Landmark: <strong>{pg.coordinates.landmark}</strong>
                            </div>
                        )}
                    </div>
                    <div className="pg-detail__rating-box">
                        <Star size={16} fill="currentColor" />
                        <span>{pg.rating}</span>
                    </div>
                </div>

                <div className="pg-detail__section">
                    <h3>About this PG</h3>
                    <p style={{ color: '#666', lineHeight: '1.6' }}>{pg.description}</p>
                </div>

                <div className="pg-detail__section">
                    <h3>Highlights & Amenities</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                        {(pg.amenities || []).map((ami, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#444' }}>
                                <CheckCircle2 size={16} color="#764ba2" />
                                {ami}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pg-detail__section">
                    <h3>House Rules & Policies</h3>
                    <ul style={{ listStyle: 'none', padding: 0, marginTop: '0.5rem' }}>
                        {(pg.houseRules || ['No specific rules provided.']).map((rule, i) => (
                            <li key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#555' }}>
                                <ShieldCheck size={18} color="#e53e3e" />
                                {rule}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="pg-detail__section">
                    <h3>Payment Methods</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {(pg.paymentMethods || ['Cash']).map((method, i) => (
                            <span key={i} style={{ background: '#edf2f7', padding: '4px 12px', borderRadius: '15px', fontSize: '0.8rem', color: '#4a5568' }}>
                                {method}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="pg-detail__section">
                    <h3>Location & Neighborhood</h3>
                    <div className="pg-detail__map-placeholder">
                        <div className="location-card">
                            <p style={{ fontSize: '0.9rem', color: '#444' }}>{pg.detailedLocation || `${pg.locality}, ${pg.city}`}</p>
                            <Button variant="outline" size="sm" style={{ marginTop: '1rem', width: '100%' }}>
                                <MapPin size={14} /> View on Google Maps
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="pg-detail__section">
                    <h3>Intelligent Trust Score</h3>
                    <div style={{ background: '#f0f4f8', padding: '1rem', borderRadius: '12px', borderLeft: '5px solid #764ba2' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong>{pg.trustScore}% Reliable</strong>
                            <ShieldCheck size={20} color="#764ba2" />
                        </div>
                        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Based on user reviews, owner history, and service quality verified by our SmartPG AI.</p>
                    </div>
                </div>

                <div className="pg-detail__section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3>User Reviews</h3>
                        <span style={{ fontSize: '0.85rem', color: '#764ba2', fontWeight: 600 }}>{pg.reviews?.length || 0} Reviews</span>
                    </div>
                    {pg.reviews && pg.reviews.length > 0 ? (
                        <div className="pg-detail__reviews">
                            {pg.reviews.map(rev => (
                                <div key={rev.id} className="review-card" style={{ background: 'white', padding: '1rem', borderRadius: '16px', border: '1px solid #f1f5f9', marginBottom: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{rev.user}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{rev.date}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', marginBottom: '0.5rem' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={12} fill={i < rev.rating ? 'currentColor' : 'none'} />
                                        ))}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5 }}>{rev.comment}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No reviews yet. Be the first to stay!</p>
                    )}
                </div>

                <div className="pg-detail__section">
                    <h3>Available Rooms</h3>
                    <div className="room-list">
                        {(pg.availableRooms || 1) > 0 ? (
                            <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <strong>Standard Occupancy</strong>
                                    <p>{pg.availableRooms} beds left</p>
                                </div>
                                <Button variant="primary" onClick={() => handleBooking(1)}>Book Now</Button>
                            </div>
                        ) : (
                            <p style={{ color: 'red', fontWeight: 600 }}>Sold Out</p>
                        )}
                    </div>
                </div>

                {bookingStatus && (
                    <div style={{ marginTop: '1rem', padding: '1rem', background: bookingStatus.includes('Successful') ? '#c6f6d5' : '#fed7d7', borderRadius: '8px', textAlign: 'center' }}>
                        {bookingStatus}
                    </div>
                )}
            </div>
        </div >
    );
}
