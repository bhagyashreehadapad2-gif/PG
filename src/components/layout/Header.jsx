import React from 'react';
import { Bell, Filter, Search as SearchIcon } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import './Header.css';

export function Header({ title = 'PG Finder', showSearch = false, onSearchClick }) {
    return (
        <header className="pg-header">
            <div className="pg-header__top">
                <h1 className="pg-header__title">{title}</h1>
                <button className="pg-header__icon-btn" aria-label="Notifications">
                    <Bell size={20} />
                    <span className="pg-header__notification-dot"></span>
                </button>
            </div>

            {showSearch && (
                <div className="pg-header__search-area">
                    <Input
                        icon={SearchIcon}
                        placeholder="Search city, locality, or landmark..."
                        onClick={onSearchClick}
                        readOnly={!!onSearchClick} // If we want to navigate to a search page on click
                    />
                    <Button variant="outline" className="pg-header__filter-btn" aria-label="Filters">
                        <Filter size={20} />
                    </Button>
                </div>
            )}
        </header>
    );
}
