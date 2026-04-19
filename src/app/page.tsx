import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <header className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Dashboard Overview</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back to PharmaPlus Admin.</p>
          </div>
          <div>
            <button className="btn-primary">New Sale +</button>
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {[
            { title: "Total Sales", value: "$12,450", color: "var(--primary)" },
            { title: "Prescriptions Validated", value: "145", color: "var(--secondary)" },
            { title: "Low Stock Alerts", value: "12", color: "var(--warning)" },
            { title: "Expired Batches", value: "3", color: "var(--danger)" }
          ].map((stat, i) => (
            <div key={i} className="glass-panel" style={{ padding: '1.5rem', borderLeft: `4px solid ${stat.color}` }}>
              <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{stat.title}</h3>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stat.value}</div>
            </div>
          ))}
        </section>

        <section className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
          <h2>Recent Activity</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Chart or recent transactions table will be placed here.</p>
        </section>
      </main>
    </div>
  );
}
