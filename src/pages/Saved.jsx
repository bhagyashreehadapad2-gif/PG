import React from 'react';
import { Header } from '../components/layout/Header';
import { mockPGs } from '../data/mockData';
import { PGListCard } from '../components/features/PGListCard';
import { useNavigate } from 'react-router-dom';

export function Saved() {
    const navigate = useNavigate();
    // For demo, just showing the first PG as saved
    const savedPGs = mockPGs.slice(0, 1);

    return (
        <div className="pg-page-container">
            <Header title="Saved PGs" />
            <div style={{ padding: '1rem' }}>
                {savedPGs.length > 0 ? (
                    savedPGs.map(pg => (
                        <PGListCard
                            key={pg.id}
                            pg={pg}
                            onClick={() => navigate(`/pg/${pg.id}`)}
                        />
                    ))
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
                        <p>No saved PGs yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
