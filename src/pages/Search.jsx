import React, { useState, useCallback } from 'react';
import { Header } from '../components/layout/Header';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { mockPGs } from '../data/mockData';
import { PGListCard } from '../components/features/PGListCard';
import { Search as SearchIcon, Map, List, SlidersHorizontal, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';

const center = {
    lat: 12.9345,
    lng: 77.6266
};

const mapContainerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: '16px'
};

const mapOptions = {
    disableDefaultUI: true,
    zoomControl: false,
    styles: [
        {
            "featureType": "poi",
            "elementType": "labels",
            "stylers": [{ "visibility": "off" }]
        }
    ]
};

export function Search() {
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
    const navigate = useNavigate();

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
    });

    const [map, setMap] = useState(null);

    const onLoad = useCallback(function callback(map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map) {
        setMap(null);
    }, []);

    return (
        <div className="pg-page-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', paddingBottom: '70px' }}>
            <div style={{ padding: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--surface-color)' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    <Input
                        icon={SearchIcon}
                        placeholder="Koramangala, Bangalore..."
                        defaultValue="Bangalore"
                    />
                    <Button variant="outline" style={{ padding: '0 1rem' }} aria-label="Filters">
                        <SlidersHorizontal size={20} />
                    </Button>
                </div>

                {/* View toggle */}
                <div style={{ display: 'flex', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', padding: '0.25rem' }}>
                    <Button
                        variant={viewMode === 'list' ? 'primary' : 'ghost'}
                        fullWidth
                        onClick={() => setViewMode('list')}
                        icon={List}
                    >
                        List View
                    </Button>
                    <Button
                        variant={viewMode === 'map' ? 'primary' : 'ghost'}
                        fullWidth
                        onClick={() => setViewMode('map')}
                        icon={Map}
                    >
                        Map View
                    </Button>
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-color)', padding: '1rem', position: 'relative' }}>
                {viewMode === 'list' ? (
                    <div className="pg-search-results">
                        <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Showing {mockPGs.length} options</p>
                        {mockPGs.map(pg => (
                            <PGListCard
                                key={pg.id}
                                pg={pg}
                                onClick={() => navigate(`/pg/${pg.id}`)}
                            />
                        ))}
                    </div>
                ) : (
                    <div style={{ height: '100%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                        {isLoaded ? (
                            <GoogleMap
                                mapContainerStyle={mapContainerStyle}
                                center={center}
                                zoom={13}
                                onLoad={onLoad}
                                onUnmount={onUnmount}
                                options={mapOptions}
                            >
                                {mockPGs.map((pg) => (
                                    <OverlayView
                                        key={pg.id}
                                        position={{ lat: pg.latitude, lng: pg.longitude }}
                                        mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                                    >
                                        <div
                                            onClick={() => navigate(`/pg/${pg.id}`)}
                                            style={{
                                                transform: 'translate(-50%, -100%)',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <div style={{
                                                backgroundColor: 'var(--primary)',
                                                color: 'white',
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                fontWeight: 'bold',
                                                fontSize: '0.9rem',
                                                boxShadow: '0 4px 12px rgba(118, 75, 162, 0.4)',
                                                whiteSpace: 'nowrap',
                                                border: '2px solid white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '4px'
                                            }}>
                                                ₹{pg.rent / 1000}k
                                            </div>
                                            {/* Pin tail */}
                                            <div style={{
                                                width: 0,
                                                height: 0,
                                                borderLeft: '8px solid transparent',
                                                borderRight: '8px solid transparent',
                                                borderTop: '10px solid var(--primary)',
                                                margin: '-1px auto 0'
                                            }}></div>
                                        </div>
                                    </OverlayView>
                                ))}
                            </GoogleMap>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5' }}>
                                <p>Loading Map...</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
