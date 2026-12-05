import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-layout">
      <div
        className={`sidebar-backdrop${sidebarOpen ? ' show' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <Sidebar
        open={sidebarOpen}
        onNavigate={closeSidebar}
      />

      <div className="main-area">
        <Header onMenuToggle={() => setSidebarOpen((open) => !open)} />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
