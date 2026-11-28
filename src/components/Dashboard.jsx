import React from 'react'

export default function Dashboard({ user, onLogout }) {
  const getInitials = (name) => {
    if (!name) return 'U'
    const parts = name.trim().split(' ')
    if (parts.length === 1) return parts[0][0].toUpperCase()
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }

  return (
    <div className="dashboard-card">
      <div className="avatar-badge">
        {getInitials(user?.name)}
      </div>

      <h2 className="dashboard-title">Welcome back, {user?.name || 'User'}!</h2>
      <p className="dashboard-subtitle">You have successfully authenticated.</p>

      <div className="user-details-box">
        <div className="detail-row">
          <span className="detail-label">Status</span>
          <span className="detail-value" style={{ color: 'var(--success)' }}>Active Session</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email Address</span>
          <span className="detail-value">{user?.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Full Name</span>
          <span className="detail-value">{user?.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Member Since</span>
          <span className="detail-value">{user?.createdAt || 'Today'}</span>
        </div>
      </div>

      <button onClick={onLogout} className="logout-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
        <span>Sign Out</span>
      </button>
    </div>
  )
}
