import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { MapPin, ShieldCheck, Zap, Star } from 'lucide-react';
import './Landing.css';

export function Landing() {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            <div className="landing-hero" style={{
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                minHeight: '100vh',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2rem',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="landing-logo-container" style={{ marginBottom: '2rem' }}>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '25px', display: 'inline-block', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
                        <MapPin size={48} color="#764ba2" strokeWidth={3} />
                    </div>
                </div>

                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>
                    Smart PG Finder
                </h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '3rem', maxWidth: '400px' }}>
                    The intelligent way to discover and book high-quality PG accommodations across Karnataka.
                </p>

                <div className="landing-actions" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '300px' }}>
                    <Button
                        variant="primary"
                        size="lg"
                        style={{ background: 'white', color: '#764ba2', fontWeight: 700, borderRadius: '15px', height: '60px', fontSize: '1.1rem' }}
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)', fontWeight: 600, borderRadius: '15px', height: '60px' }}
                        onClick={() => navigate('/register')}
                    >
                        Register
                    </Button>
                </div>

                <div className="landing-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginTop: '4rem' }}>
                    <div className="landing-feature-item">
                        <Zap size={20} style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Real-time Distance</h3>
                    </div>
                    <div className="landing-feature-item">
                        <ShieldCheck size={20} style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Trust Scoring</h3>
                    </div>
                    <div className="landing-feature-item">
                        <Star size={20} style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Premium Details</h3>
                    </div>
                    <div className="landing-feature-item">
                        <MapPin size={20} style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>State-wide Map</h3>
                    </div>
                </div>

                <div className="landing-footer" style={{ marginTop: '5rem', opacity: 0.7, fontSize: '0.8rem' }}>
                    &copy; 2026 Smart PG Finder. Made for Karnataka.
                </div>
            </div>
        </div>
    );
}
