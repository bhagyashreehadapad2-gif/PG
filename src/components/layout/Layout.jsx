import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function Layout() {
    return (
        <div className="pg-layout" style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%', position: 'relative' }}>
            <main className="pg-main-content" style={{ flex: 1, overflowY: 'auto', paddingBottom: '64px' }}>
                <Outlet />
            </main>
            <BottomNav />
        </div>
    );
}
