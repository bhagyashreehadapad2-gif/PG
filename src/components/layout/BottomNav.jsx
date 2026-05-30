import { LayoutDashboard, Home, Search, Heart, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './BottomNav.css';

export function BottomNav() {
    const { user } = useAuth();

    const navItems = [
        { name: 'Home', icon: Home, path: '/home' },
        { name: 'Search', icon: Search, path: '/search' },
    ];

    if (user && (user.role === 'OWNER' || user.role === 'ADMIN')) {
        navItems.push({ name: 'Manage', icon: LayoutDashboard, path: '/dashboard' });
    }

    navItems.push(
        { name: 'Saved', icon: Heart, path: '/saved' },
        { name: 'Profile', icon: User, path: '/profile' }
    );

    return (
        <nav className="pg-bottom-nav">
            {navItems.map((item) => (
                <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) => `pg-bottom-nav__item ${isActive ? 'active' : ''}`}
                >
                    <item.icon size={24} />
                    <span>{item.name}</span>
                </NavLink>
            ))}
        </nav>
    );
}
