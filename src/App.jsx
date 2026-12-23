
import { useState } from 'react'
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  ShoppingCart,
  Users,
  Package,
  Settings,
  Bell,
  Search,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Download,
  Menu,
  X,
  CircleHelp,
  CreditCard,
  Activity,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts'
import './App.css'

const revenueData = [
  { month: 'Jan', revenue: 8200, expenses: 5100 },
  { month: 'Feb', revenue: 10500, expenses: 6200 },
  { month: 'Mar', revenue: 9400, expenses: 5800 },
  { month: 'Apr', revenue: 12800, expenses: 7300 },
  { month: 'May', revenue: 11600, expenses: 6900 },
  { month: 'Jun', revenue: 15400, expenses: 8100 },
  { month: 'Jul', revenue: 14200, expenses: 7900 },
  { month: 'Aug', revenue: 17800, expenses: 9200 },
  { month: 'Sep', revenue: 16100, expenses: 8500 },
  { month: 'Oct', revenue: 19300, expenses: 10100 },
  { month: 'Nov', revenue: 18500, expenses: 9800 },
  { month: 'Dec', revenue: 22400, expenses: 11200 },
]

const transactions = [
  { id: 'TXN-2048', customer: 'Olivia Thompson', initials: 'OT', service: 'Consulting', date: '22 Dec 2026', amount: 1250, status: 'Completed' },
  { id: 'TXN-2047', customer: 'James Wilson', initials: 'JW', service: 'Software licence', date: '21 Dec 2026', amount: 890, status: 'Pending' },
  { id: 'TXN-2046', customer: 'Sophia Martin', initials: 'SM', service: 'Development', date: '20 Dec 2026', amount: 2400, status: 'Completed' },
  { id: 'TXN-2045', customer: 'Noah Williams', initials: 'NW', service: 'Support package', date: '19 Dec 2026', amount: 450, status: 'Cancelled' },
  { id: 'TXN-2044', customer: 'Isabella Brown', initials: 'IB', service: 'Consulting', date: '18 Dec 2026', amount: 1750, status: 'Completed' },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Sales', icon: ShoppingCart },
  { label: 'Customers', icon: Users },
  { label: 'Products', icon: Package },
]

function MetricCard({ title, value, change, positive, icon: Icon, description }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span className="metric-title">{title}</span>
        <span className="metric-icon"><Icon size={19} /></span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className={`change ${positive ? 'positive' : 'negative'}`}>
          {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {change}
        </span>
        <span className="metric-description">{description}</span>
      </div>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [period, setPeriod] = useState('12 months')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const filteredTransactions = transactions.filter((transaction) =>
    `${transaction.customer} ${transaction.id} ${transaction.service}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <div className="brand-name">AANexis</div>
            <div className="brand-caption">ANALYTICS PLATFORM</div>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace">
          <div className="workspace-avatar">AC</div>
          <div className="workspace-info">
            <strong>Acme Corporation</strong>
            <span>Business account</span>
          </div>
          <MoreHorizontal size={19} />
        </div>

        <div className="nav-label">MENU</div>
        <nav className="navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? 'active' : ''}`}
              onClick={() => {
                setActivePage(label)
                setMenuOpen(false)
              }}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-label tools-label">PREFERENCES</div>
        <nav className="navigation">
          <button className="nav-item" onClick={() => setActivePage('Settings')}>
            <Settings size={19} /><span>Settings</span>
          </button>
          <button className="nav-item" onClick={() => setActivePage('Help & Support')}>
            <CircleHelp size={19} /><span>Help & Support</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><ChartNoAxesCombined size={18} /></div>
            <strong>Make better decisions</strong>
            <p>Turn your business data into meaningful insights.</p>
            <span>Explore insights <ArrowUpRight size={14} /></span>
          </div>
          <div className="profile">
            <div className="profile-avatar">AF</div>
            <div className="profile-info">
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      {menuOpen && <button className="mobile-overlay" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search transactions..."
              />
              <kbd>⌘ K</kbd>
            </label>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>
            <div className="topbar-avatar">AF</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow"><span className="live-dot" /> BUSINESS OVERVIEW</div>
              <h1>{activePage === 'Overview' ? 'Dashboard overview' : activePage}</h1>
              <p>Here's what's happening with your business today.</p>
            </div>
            <div className="heading-actions">
              <button className="secondary-button" onClick={() => window.print()}>
                <Download size={16} /> Export report
              </button>
              <button className="primary-button" onClick={() => setActivePage('Analytics')}>
                <ChartNoAxesCombined size={16} /> View analytics
              </button>
            </div>
          </section>

          <section className="metrics-grid">
            <MetricCard
              title="Total revenue"
              value="£184,250"
              change="12.8%"
              positive
              icon={CreditCard}
              description="vs previous period"
            />
            <MetricCard
              title="Total orders"
              value="2,845"
              change="8.2%"
              positive
              icon={ShoppingCart}
              description="vs previous period"
            />
            <MetricCard
              title="Total customers"
              value="1,429"
              change="5.4%"
              positive
              icon={Users}
              description="vs previous period"
            />
            <MetricCard
              title="Operating expenses"
              value="£68,420"
              change="3.1%"
              positive={false}
              icon={Activity}
              description="vs previous period"
            />
          </section>

          <section className="charts-grid">
            <div className="panel revenue-panel">
              <div className="panel-heading">
                <div>
                  <h2>Revenue overview</h2>
                  <p>Revenue and expenses throughout the year</p>
                </div>
                <select value={period} onChange={(event) => setPeriod(event.target.value)} className="period-select">
                  <option>12 months</option>
                  <option>6 months</option>
                  <option>3 months</option>
                </select>
              </div>
              <div className="chart-legend">
                <span><i className="legend-dot revenue-dot" /> Revenue</span>
                <span><i className="legend-dot expenses-dot" /> Expenses</span>
              </div>
              <div className="revenue-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData.slice(period === '3 months' ? -3 : period === '6 months' ? -6 : 0)} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4169e1" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#4169e1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#edf0f5" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929bad', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#929bad', fontSize: 11 }} tickFormatter={(value) => `£${value / 1000}k`} />
                    <Tooltip formatter={(value) => `£${value.toLocaleString('en-GB')}`} contentStyle={{ borderRadius: 10, border: '1px solid #e9edf3', boxShadow: '0 5px 20px #1c2c4512' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#4169e1" strokeWidth={2.5} fill="url(#revenueFill)" />
                    <Area type="monotone" dataKey="expenses" stroke="#a8b5ca" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel performance-panel">
              <div className="panel-heading">
                <div>
                  <h2>Business performance</h2>
                  <p>Monthly sales performance</p>
                </div>
                <button className="icon-button" aria-label="More options"><MoreHorizontal size={20} /></button>
              </div>
              <div className="performance-total">£22,400 <span>+12.4%</span></div>
              <div className="performance-subtitle">Highest monthly revenue</div>
              <div className="performance-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData.slice(-6)} barSize={20}>
                    <CartesianGrid stroke="#edf0f5" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#929bad', fontSize: 11 }} />
                    <YAxis hide />
                    <Tooltip formatter={(value) => `£${value.toLocaleString('en-GB')}`} contentStyle={{ borderRadius: 10, border: '1px solid #e9edf3' }} />
                    <Bar dataKey="revenue" fill="#4169e1" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="performance-footer">
                <span>Last 6 months</span>
                <span>Sample reporting data</span>
              </div>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel transactions-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent transactions</h2>
                  <p>Latest activity across your business</p>
                </div>
                <button className="text-button" onClick={() => setActivePage('Sales')}>View all <ArrowUpRight size={15} /></button>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">{transaction.initials}</div>
                            <div><strong>{transaction.customer}</strong><span>{transaction.id}</span></div>
                          </div>
                        </td>
                        <td>{transaction.service}</td>
                        <td>{transaction.date}</td>
                        <td className="amount-cell">£{transaction.amount.toLocaleString('en-GB')}</td>
                        <td><span className={`status status-${transaction.status.toLowerCase()}`}>{transaction.status}</span></td>
                      </tr>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <tr><td colSpan="5" className="empty-state">No matching transactions found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel summary-panel">
              <div className="panel-heading">
                <div>
                  <h2>Business summary</h2>
                  <p>Key financial indicators</p>
                </div>
                <MoreHorizontal size={20} />
              </div>
              <div className="summary-item">
                <div className="summary-icon blue"><CreditCard size={18} /></div>
                <div className="summary-details"><span>Net profit</span><strong>£115,830</strong></div>
                <span className="summary-change">+9.6%</span>
              </div>
              <div className="summary-item">
                <div className="summary-icon purple"><Users size={18} /></div>
                <div className="summary-details"><span>Average order value</span><strong>£64.76</strong></div>
                <span className="summary-change">+4.2%</span>
              </div>
              <div className="summary-item">
                <div className="summary-icon orange"><Activity size={18} /></div>
                <div className="summary-details"><span>Profit margin</span><strong>62.9%</strong></div>
                <span className="summary-change">+2.1%</span>
              </div>
              <div className="summary-note">
                <CalendarDays size={16} />
                <span>Figures shown are illustrative demo data.</span>
              </div>
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 AANexis Analytics. Demonstration project.</span>
            <span>Built for better business decisions.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
