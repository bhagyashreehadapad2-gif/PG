import React from 'react';
import { MapPin, Star, IndianRupee } from 'lucide-react';
import { Card, CardImage, CardContent } from '../ui/Card';
import './PGListCard.css';

export function PGListCard({ pg, onClick }) {
    return (
        <Card onClick={onClick} className="pg-list-card">
            <div className="pg-list-card__image-wrapper">
                <CardImage src={pg.image || pg.images?.[0]} alt={pg.name} className="pg-list-card__image" />
                <div className="pg-list-card__badge pg-list-card__badge--type">
                    {pg.type}
                </div>
                <div className="pg-list-card__rating">
                    <Star size={14} className="pg-list-card__star" fill="currentColor" />
                    <span>{pg.rating}</span>
                </div>
            </div>

            <CardContent className="pg-list-card__content">
                <div className="pg-list-card__header">
                    <h3 className="pg-list-card__title truncate">{pg.name}</h3>
                    <div className="pg-list-card__price">
                        <IndianRupee size={16} />
                        <span>{pg.rent}<span>/mo</span></span>
                    </div>
                </div>

                <div className="pg-list-card__location">
                    <MapPin size={14} className="text-muted" />
                    <span className="text-muted truncate">{pg.locality}</span>
                </div>

                <div className="pg-list-card__amenities">
                    {pg.amenities.slice(0, 3).map((amenity, idx) => (
                        <span key={idx} className="pg-list-card__amenity-pill">
                            {amenity}
                        </span>
                    ))}
                    {pg.amenities.length > 3 && (
                        <span className="pg-list-card__amenity-pill">+ {pg.amenities.length - 3}</span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
