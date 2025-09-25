import { useState } from 'react'
import './App.css'

interface MetricCardProps {
  title: string
  value: string | number
  change: string
  trend: 'up' | 'down'
  icon: string
}

function MetricCard({ title, value, change, trend, icon }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <h3 className="metric-title">{title}</h3>
        <span className="metric-icon">{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className={`metric-change ${trend}`}>
        {trend === 'up' ? '↗' : '↘'} {change}
      </div>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const metrics = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      trend: 'up' as const,
      icon: '💰'
    },
    {
      title: 'Active Users',
      value: '2,350',
      change: '+15.3%',
      trend: 'up' as const,
      icon: '👥'
    },
    {
      title: 'Orders',
      value: '1,234',
      change: '-2.4%',
      trend: 'down' as const,
      icon: '📦'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+5.1%',
      trend: 'up' as const,
      icon: '📈'
    }
  ]

  const recentActivities = [
    { id: 1, action: 'New order received', time: '2 minutes ago', status: 'success' },
    { id: 2, action: 'Payment processed', time: '5 minutes ago', status: 'success' },
    { id: 3, action: 'User registered', time: '10 minutes ago', status: 'info' },
    { id: 4, action: 'System maintenance', time: '1 hour ago', status: 'warning' }
  ]

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's what's happening.</p>
        </div>
        <div className="header-right">
          <button className="btn btn-primary">+ New Project</button>
          <div className="user-avatar">👤</div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
        <button 
          className={`nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
        <button 
          className={`nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {/* Metrics Grid */}
        <section className="metrics-section">
          <h2 className="section-title">Key Metrics</h2>
          <div className="metrics-grid">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>
        </section>

        {/* Charts and Activities */}
        <div className="dashboard-grid">
          {/* Chart Section */}
          <section className="chart-section">
            <h2 className="section-title">Revenue Trend</h2>
            <div className="chart-container">
              <div className="chart-placeholder">
                <div className="chart-bars">
                  {[65, 80, 45, 90, 75, 85, 95].map((height, index) => (
                    <div 
                      key={index} 
                      className="chart-bar" 
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <p className="chart-label">Last 7 days</p>
              </div>
            </div>
          </section>

          {/* Recent Activities */}
          <section className="activities-section">
            <h2 className="section-title">Recent Activities</h2>
            <div className="activities-list">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className={`activity-indicator ${activity.status}`} />
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Quick Actions */}
        <section className="quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-card">
              <span className="action-icon">📊</span>
              <span className="action-text">Generate Report</span>
            </button>
            <button className="action-card">
              <span className="action-icon">⚙️</span>
              <span className="action-text">Settings</span>
            </button>
            <button className="action-card">
              <span className="action-icon">📧</span>
              <span className="action-text">Send Email</span>
            </button>
            <button className="action-card">
              <span className="action-icon">📱</span>
              <span className="action-text">Mobile App</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
