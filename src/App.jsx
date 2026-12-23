import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, CalendarDays,
  ChartNoAxesCombined, ChevronDown, CircleDollarSign, ClipboardList, Download,
  LayoutDashboard, Menu, Package, Search, Sparkles, TrendingUp, Users, Wallet, X,
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'
import { currency, monthlyData, number, percent, totals, transactions } from './data'
import './App.css'
import './theme.css'

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Sales', icon: ClipboardList },
  { label: 'Customers', icon: Users },
  { label: 'Products', icon: Package },
]
const periods = [
  { label: 'Last 12 months', count: 12 },
  { label: 'Last 6 months', count: 6 },
  { label: 'Last 3 months', count: 3 },
]
const dateLabel = (date) => new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date + 'T12:00:00Z'))
const initials = (name) => name.split(' ').map((part) => part[0]).join('').slice(0, 2)
const change = (current, previous) => previous ? (current - previous) / previous * 100 : 0

function Brand() {
  return <div className="brand">
    <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="brand-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#9d91ff" /><stop offset="1" stopColor="#5c68f1" />
      </linearGradient></defs>
      <rect width="40" height="40" rx="12" fill="url(#brand-gradient)" />
      <path d="M9 29 18 10h5l9 19h-6l-5.5-12L15 29Z" fill="white" />
      <path d="M17 25h7l2 4H15Z" fill="#d7d3ff" />
    </svg>
    <div><strong>AAsis</strong><span>Intelligence platform</span></div>
  </div>
}

function Sidebar({ page, navigate, open, close }) {
  return <>
    {open && <button className="scrim" aria-label="Close navigation" onClick={close} />}
    <aside id="workspace-navigation" className={'sidebar' + (open ? ' is-open' : '')}>
      <div className="brand-row"><Brand /><button className="close-menu" onClick={close} aria-label="Close navigation"><X size={20} /></button></div>
      <div className="workspace">
        <span className="workspace-mark">A</span>
        <div><strong>AAsis workspace</strong><span>Business intelligence</span></div>
      </div>
      <div className="side-label">WORKSPACE</div>
      <nav aria-label="Main navigation" className="side-nav">
        {navigation.map(({ label, icon: Icon }) => <button key={label}
          className={'nav-link' + (page === label ? ' selected' : '')}
          aria-current={page === label ? 'page' : undefined} onClick={() => navigate(label)}>
          <Icon size={19} strokeWidth={1.8} /><span>{label}</span>
          {page === label && <span className="selected-mark" />}
        </button>)}
      </nav>
      <div className="side-bottom">
        <div className="demo-card">
          <span className="demo-icon"><Sparkles size={17} /></span>
          <strong>Demo workspace</strong>
          <p>Explore business reporting with fictional data.</p>
        </div>
        <div className="side-profile"><span className="profile-mark">AD</span>
          <div><strong>Analyst workspace</strong><span>Demo account</span></div>
        </div>
      </div>
    </aside>
  </>
}

function Sparkline({ records, field, colour }) {
  const values = records.map((row) => field === 'profit' ? row.revenue - row.expenses : row[field])
  const min = Math.min(...values)
  const range = Math.max(...values) - min || 1
  const points = values.map((value, index) => [
    2 + index / Math.max(values.length - 1, 1) * 70, 29 - (value - min) / range * 24,
  ])
  return <svg className="sparkline" viewBox="0 0 74 34" aria-hidden="true">
    <polyline points={points.map((point) => point.join(',')).join(' ')}
      fill="none" stroke={colour} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function MetricCard({ title, value, field, current, previous, records, icon: Icon, tone, colour }) {
  const delta = change(current, previous)
  const Direction = delta >= 0 ? ArrowUpRight : ArrowDownRight
  return <article className={'metric-card ' + tone}>
    <div className="metric-heading"><span>{title}</span><span className="metric-icon"><Icon size={19} /></span></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot">
      <span className={'delta' + (delta < 0 ? ' down' : '')}><Direction size={14} />{percent(Math.abs(delta))}</span>
      <span className="comparison">vs prior period</span>
      <Sparkline records={records} field={field} colour={colour} />
    </div>
  </article>
}

function ChartTooltip({ active, payload, label, isCurrency = true }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip"><strong>{label}</strong>
    {payload.map((entry) => <div key={entry.dataKey}><i style={{ background: entry.color || entry.fill }} />
      <span>{entry.name}</span><b>{isCurrency ? currency(entry.value) : number(entry.value)}</b>
    </div>)}
  </div>
}

function Charts({ records }) {
  const peak = records.reduce((best, row) => row.orders > best.orders ? row : best, records[0])
  return <section className="charts-grid" aria-label="Business charts">
    <article className="panel revenue-panel">
      <div className="panel-title"><div><h2>Revenue & expenses</h2><p>Monthly financial performance</p></div>
        <span className="panel-icon"><Activity size={18} /></span>
      </div>
      <div className="legend"><span><i className="revenue-dot" />Revenue</span><span><i className="expense-dot" />Expenses</span></div>
      <div className="chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={records} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenue-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9588ff" stopOpacity={0.23} />
                <stop offset="100%" stopColor="#9588ff" stopOpacity={0.015} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#3a475d" vertical={false} strokeDasharray="3 4" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#a8b5ca', fontSize: 11 }} tickMargin={12} minTickGap={12} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a8b5ca', fontSize: 11 }}
              tickFormatter={(v) => '£' + v / 1000 + 'k'} width={49} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#9588ff" strokeWidth={2.8} fill="url(#revenue-gradient)" />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#a0b0c9" strokeWidth={2.2} strokeDasharray="5 4" fill="transparent" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
    <article className="panel sales-panel">
      <div className="panel-title"><div><h2>Monthly sales</h2><p>Orders by month</p></div>
        <span className="panel-icon violet"><BarChart3 size={18} /></span>
      </div>
      <div className="peak-value">{number(peak.orders)} <span>peak orders</span></div>
      <div className="bar-frame">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={records} margin={{ top: 8, right: 2, left: 2, bottom: 0 }}>
            <CartesianGrid stroke="#3a475d" vertical={false} strokeDasharray="3 4" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#a8b5ca', fontSize: 10 }} tickMargin={10} minTickGap={12} />
            <YAxis hide />
            <Tooltip content={<ChartTooltip isCurrency={false} />} cursor={{ fill: '#34335a' }} />
            <Bar dataKey="orders" name="Orders" radius={[5, 5, 0, 0]} maxBarSize={27}>
              {records.map((row) => <Cell key={row.key} fill={row.key === peak.key ? '#9588ff' : '#706ac5'} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-caption"><span className="caption-dot" />Peak in {peak.label}</div>
    </article>
  </section>
}

function TransactionTable({ rows, onViewAll, full = false }) {
  return <article className="panel transaction-panel">
    <div className="panel-title"><div><h2>{full ? 'Transactions' : 'Recent transactions'}</h2>
      <p>{full ? 'Fictional transaction sample' : 'Latest activity in the demo dataset'}</p></div>
      {!full && <button className="link-button" onClick={onViewAll}>View all <ArrowRight size={15} /></button>}
    </div>
    <div className="table-scroll"><table>
      <thead><tr><th>Customer</th><th>Service</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody>{rows.map((row, index) => <tr key={row.id}>
        <td><div className="customer"><span className={'customer-mark shade-' + index % 4}>{initials(row.customer)}</span>
          <div><strong>{row.customer}</strong><small>{row.id}</small></div></div></td>
        <td>{row.service}</td><td>{dateLabel(row.date)}</td><td className="amount">{currency(row.amount)}</td>
        <td><span className={'status ' + row.status.toLowerCase()}><i />{row.status}</span></td>
      </tr>)}
      {!rows.length && <tr><td colSpan="5" className="empty">No matching transactions. Try another search or reporting period.</td></tr>}
      </tbody>
    </table></div>
  </article>
}

function Insights({ records, total }) {
  const best = records.reduce((a, b) => a.revenue > b.revenue ? a : b, records[0])
  const expenseRatio = total.revenue ? total.expenses / total.revenue * 100 : 0
  return <article className="panel insights-panel">
    <div className="panel-title"><div><h2>Business insights</h2><p>Highlights from this period</p></div>
      <span className="panel-icon violet"><Sparkles size={18} /></span>
    </div>
    <div className="insight-list">
      <div className="insight"><span className="insight-icon indigo"><TrendingUp size={18} /></span>
        <div><strong>Strongest month</strong><p>{best.label} led revenue at {currency(best.revenue)}.</p></div></div>
      <div className="insight"><span className="insight-icon mint"><CircleDollarSign size={18} /></span>
        <div><strong>Profit margin</strong><p>{percent(total.margin)} of revenue remained after expenses.</p></div></div>
      <div className="insight"><span className="insight-icon amber"><Wallet size={18} /></span>
        <div><strong>Expense share</strong><p>Operating expenses accounted for {percent(expenseRatio)} of revenue.</p></div></div>
    </div>
  </article>
}

function Directory({ page, rows }) {
  const groups = new Map()
  rows.forEach((row) => {
    const key = page === 'Customers' ? row.customer : row.service
    const group = groups.get(key) || { name: key, count: 0, value: 0 }
    group.count += 1
    if (row.status === 'Completed') group.value += row.amount
    groups.set(key, group)
  })
  return <article className="panel directory"><div className="panel-title"><div>
    <h2>{page === 'Customers' ? 'Customer directory' : 'Service portfolio'}</h2>
    <p>Based on transactions in the fictional sample</p></div></div>
    <div className="directory-grid">{Array.from(groups.values()).map((group) => <div className="directory-item" key={group.name}>
      <span className="insight-icon indigo">{page === 'Customers' ? <Users size={18} /> : <Package size={18} />}</span>
      <strong>{group.name}</strong><span>{group.count} transaction{group.count === 1 ? '' : 's'}</span>
      <b>{currency(group.value)} completed</b>
    </div>)}</div>
    {!groups.size && <p className="empty">No records in this period.</p>}
  </article>
}

function App() {
  const [page, setPage] = useState('Overview')
  const [period, setPeriod] = useState(12)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const searchRef = useRef(null)
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])
  const records = useMemo(() => monthlyData.slice(-period), [period])
  const previous = useMemo(() => totals(monthlyData.slice(-period * 2, -period)), [period])
  const total = useMemo(() => totals(records), [records])
  const start = records[0].key
  const end = records[records.length - 1].key
  const periodRows = transactions.filter((row) => row.date.slice(0, 7) >= start && row.date.slice(0, 7) <= end)
  const matches = periodRows.filter((row) => [row.id, row.customer, row.service, row.status]
    .join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const navigate = (next) => { setPage(next); setMenuOpen(false); setSearch(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const overview = page === 'Overview' || page === 'Analytics'
  const metrics = [
    { title: 'Total revenue', field: 'revenue', value: currency(total.revenue), icon: CircleDollarSign, tone: 'blue', colour: '#8096ff' },
    { title: 'Net profit', field: 'profit', value: currency(total.profit), icon: TrendingUp, tone: 'purple', colour: '#b394ff' },
    { title: 'Total orders', field: 'orders', value: number(total.orders), icon: ClipboardList, tone: 'teal', colour: '#62c6b2' },
    { title: 'New customers', field: 'customers', value: number(total.customers), icon: Users, tone: 'amber', colour: '#e4af65' },
  ]
  const subtitles = {
    Overview: 'A clear view of your business performance and recent activity.',
    Analytics: 'Explore financial trends and sales performance over time.',
    Sales: 'Review and search the transaction sample.',
    Customers: 'Explore customers represented in the transaction sample.',
    Products: 'Review the services represented in the transaction sample.',
  }
  return <div className="app-shell">
    <Sidebar page={page} navigate={navigate} open={menuOpen} close={() => setMenuOpen(false)} />
    <main className="main">
      <header className="topbar">
        <div className="crumb"><button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="workspace-navigation"><Menu size={21} /></button>
          <span>Workspace</span><span className="crumb-divider">/</span><strong>{page}</strong></div>
        <div className="top-actions">
          <label className="search"><Search size={17} /><input ref={searchRef} value={search} placeholder="Search transactions" aria-label="Search transactions"
            onChange={(event) => { setSearch(event.target.value); setPage('Sales') }} />
            <kbd>Ctrl K</kbd></label>
          <span className="demo-badge"><i />Demo data</span>
        </div>
      </header>
      <div className="content">
        <section className="page-heading">
          <div><div className="eyebrow"><span /> BUSINESS INTELLIGENCE</div>
            <h1>{page === 'Overview' ? 'Business overview' : page}</h1><p>{subtitles[page]}</p></div>
          <div className="heading-actions">
            <label className="period-control"><CalendarDays size={17} />
              <select value={period} onChange={(event) => setPeriod(Number(event.target.value))} aria-label="Reporting period">
                {periods.map((item) => <option key={item.count} value={item.count}>{item.label}</option>)}
              </select><ChevronDown size={14} /></label>
            <button className="export-button" onClick={() => window.print()}><Download size={16} />Export report</button>
          </div>
        </section>
        <div className="report-range"><CalendarDays size={14} />
          {records[0].label} – {records[records.length - 1].label}
          <span>·</span> Fictional demo data
        </div>
        {overview && <>
          <section className="metrics-grid" aria-label="Key business metrics">
            {metrics.map((metric) => <MetricCard key={metric.field} {...metric} records={records}
              current={total[metric.field]} previous={previous[metric.field]} />)}
          </section>
          <Charts records={records} />
          {page === 'Overview' ? <section className="bottom-grid">
            <TransactionTable rows={matches.slice(0, 5)} onViewAll={() => navigate('Sales')} />
            <Insights records={records} total={total} />
          </section> : <Insights records={records} total={total} />}
        </>}
        {page === 'Sales' && <TransactionTable rows={matches} full />}
        {(page === 'Customers' || page === 'Products') && <Directory page={page} rows={periodRows} />}
        <footer>© 2026 AAsis Analytics <span>Fictional demonstration data</span></footer>
      </div>
    </main>
  </div>
}
export default App





