import React from 'react';

// Added "export default" so App.js can import this module safely
export default function MainLayout({ children, currentTab, setCurrentTab, onLogout }) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0f172a", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      
      {/* Global CSS Injector for Hover micro-interactions & Hidden Scrollbars on mobile */}
      <style>{`
        .layout-tab-btn {
          transition: all 0.2s ease-in-out;
        }
        .layout-tab-btn:hover {
          background-color: #334155 !important;
          color: #f8fafc !important;
        }
        .layout-tab-active {
          background-color: #6366f1 !important;
          color: #ffffff !important;
        }
        .layout-logout-btn {
          transition: all 0.2s ease-in-out;
        }
        .layout-logout-btn:hover {
          background-color: rgba(239, 68, 68, 0.1) !important;
        }
        /* Hides ugly scrollbars on responsive touch/scroll tabs while keeping scroll functionality */
        .layout-nav::-webkit-scrollbar {
          display: none;
        }
        .layout-nav {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Header Bar */}
      <header style={layoutStyles.header}>
        <div style={layoutStyles.brandSection}>
          <div style={layoutStyles.logo}>🛒</div>
          <div>
            <h1 style={layoutStyles.shopName}>Urban Attire Store</h1>
            <span style={layoutStyles.junctionTag}>Branch Junction</span>
          </div>
        </div>

        <button onClick={onLogout} style={layoutStyles.logoutBtn} className="layout-logout-btn">
          Logout
        </button>
      </header>

      {/* Navigation Tabs */}
      <nav style={layoutStyles.navBar} className="layout-nav">
        <button
          onClick={() => setCurrentTab("dashboard")}
          className={`layout-tab-btn ${currentTab === "dashboard" ? "layout-tab-active" : ""}`}
          style={layoutStyles.tabBtn}
        >
          📊 Analytics Dashboard
        </button>
        <button
          onClick={() => setCurrentTab("inward")}
          className={`layout-tab-btn ${currentTab === "inward" ? "layout-tab-active" : ""}`}
          style={layoutStyles.tabBtn}
        >
          📦 Inward Material
        </button>
        <button
          onClick={() => setCurrentTab("sales")}
          className={`layout-tab-btn ${currentTab === "sales" ? "layout-tab-active" : ""}`}
          style={layoutStyles.tabBtn}
        >
          💰 Sales Material
        </button>
      </nav>

      {/* Page Content Container */}
      <main style={layoutStyles.mainContent}>{children}</main>
    </div>
  );
}

const layoutStyles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 24px",
    backgroundColor: "#1e293b",
    borderBottom: "1px solid #334155",
    flexWrap: "wrap",
    gap: "15px",
  },
  brandSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logo: {
    fontSize: "28px",
    background: "#334155",
    padding: "8px",
    borderRadius: "10px",
  },
  shopName: {
    fontSize: "18px",
    fontWeight: "700",
    margin: "0",
    color: "#f8fafc",
  },
  junctionTag: {
    fontSize: "12px",
    color: "#6366f1",
    fontWeight: "600",
  },
  logoutBtn: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #ef4444",
    backgroundColor: "transparent",
    color: "#ef4444",
    fontWeight: "600",
    cursor: "pointer",
  },
  navBar: {
    display: "flex",
    gap: "8px",
    padding: "12px 24px",
    backgroundColor: "#0f172a",
    borderBottom: "1px solid #1e293b",
    overflowX: "auto",
  },
  tabBtn: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1e293b",
    color: "#94a3b8",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  mainContent: {
    padding: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
};
