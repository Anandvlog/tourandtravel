import { useState } from 'react'

type Role = 'Owner' | 'Driver' | 'Admin' | 'Agent'
const roleData: Record<Role, { title: string; subtitle: string; stats: [string, string][]; rows: [string, string, string][] }> = {
  Owner: { title: 'Fleet performance', subtitle: 'Manage vehicles, drivers, documents, and earnings.', stats: [['Active vehicles', '12'], ['This month', '₹2.46L'], ['Pending documents', '3']], rows: [['GJ 05 AB 1298', 'Available', 'Update pricing'], ['GJ 05 CD 8842', 'On trip', 'Track vehicle']] },
  Driver: { title: 'Driver command centre', subtitle: 'Keep trips, documents, availability, and earnings in one view.', stats: [['Today’s rides', '4'], ['Today’s earnings', '₹2,840'], ['Rating', '4.9 ★']], rows: [['Silvassa → Surat', 'Pickup in 26 min', 'Start navigation'], ['Vehicle inspection', 'Due today', 'Complete checklist']] },
  Admin: { title: 'Platform overview', subtitle: 'Monitor bookings, payments, fleet approvals, and support operations.', stats: [['Live bookings', '184'], ['Gross revenue', '₹8.4L'], ['Support tickets', '12']], rows: [['Vehicle approval queue', '8 awaiting review', 'Review queue'], ['Refund requests', '3 awaiting action', 'Open payments']] },
  Agent: { title: 'Travel agent workspace', subtitle: 'Create customer itineraries and manage group package requests.', stats: [['Open leads', '26'], ['Package sales', '₹1.82L'], ['Conversion rate', '18.4%']], rows: [['Goa family package', '4 travellers · new', 'Prepare quote'], ['Rajasthan group tour', '12 travellers · paid', 'View itinerary']] },
}

function OperationsHub() {
  const [role, setRole] = useState<Role>('Owner')
  const data = roleData[role]
  return <section className="operations" id="business"><div className="operations-top"><div><p className="eyebrow">ROLE-BASED WORKSPACES</p><h2>One platform. Every travel professional.</h2></div><p>Interactive frontend previews for the operational portals in the product roadmap.</p></div><div className="role-tabs" role="tablist">{(Object.keys(roleData) as Role[]).map((item) => <button role="tab" aria-selected={role === item} className={role === item ? 'active' : ''} onClick={() => setRole(item)} key={item}>{item} portal</button>)}</div><div className="portal-card"><div className="portal-title"><div><span className="portal-badge">{role.charAt(0)}</span><h3>{data.title}<small>{data.subtitle}</small></h3></div><button>Open full dashboard →</button></div><div className="portal-stats">{data.stats.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b><i>↗ Live data</i></div>)}</div><div className="portal-table">{data.rows.map(([title, status, action]) => <div key={title}><strong>{title}</strong><span>{status}</span><button>{action} →</button></div>)}</div></div></section>
}

export default OperationsHub
