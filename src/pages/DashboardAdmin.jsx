import DashboardLayout from '../components/DashboardLayout';

const DashboardAdmin = () => {
  const user = {
    name: 'Admin User',
    title: 'Super Admin',
    icon: 'fa-user',
    color: 'var(--primary)'
  };

  const sidebarItems = [
    { label: 'Dashboard', icon: 'fa-chart-pie', active: true },
    { label: 'User Management', icon: 'fa-users' },
    { label: 'Sports Categories', icon: 'fa-medal' },
    { label: 'Schedules', icon: 'fa-calendar-check' },
    { label: 'Settings', icon: 'fa-gear' }
  ];

  return (
    <DashboardLayout role="Admin" user={user} sidebarItems={sidebarItems}>
      <div className="dashboard-header">
        <h2>Overview</h2>
        <button className="btn btn-primary"><i className="fa-solid fa-plus"></i> Add New User</button>
      </div>

      <div className="card-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Total Players</h3>
            <i className="fa-solid fa-users" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>1,245</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}><i className="fa-solid fa-arrow-up"></i> +12% this month</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Active Coaches</h3>
            <i className="fa-solid fa-user-tie" style={{ color: 'var(--warning)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>84</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}><i className="fa-solid fa-arrow-up"></i> +5% this month</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Sports</h3>
            <i className="fa-solid fa-basketball" style={{ color: 'var(--accent)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>12</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Categories Active</div>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1.5rem' }}>Recent Registrations</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-muted)' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '1rem' }}>Name</th>
              <th style={{ padding: '1rem' }}>Role</th>
              <th style={{ padding: '1rem' }}>Sport</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <td style={{ padding: '1rem', color: 'var(--text)' }}>Rahul Kumar</td>
              <td style={{ padding: '1rem' }}>Player</td>
              <td style={{ padding: '1rem' }}>Cricket</td>
              <td style={{ padding: '1rem' }}><span style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>Active</span></td>
              <td style={{ padding: '1rem' }}><button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>View</button></td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <td style={{ padding: '1rem', color: 'var(--text)' }}>Sarah Jenkins</td>
              <td style={{ padding: '1rem' }}>Coach</td>
              <td style={{ padding: '1rem' }}>Tennis</td>
              <td style={{ padding: '1rem' }}><span style={{ background: 'rgba(245, 158, 11, 0.2)', color: 'var(--warning)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>Pending</span></td>
              <td style={{ padding: '1rem' }}><button className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Approve</button></td>
            </tr>
            <tr>
              <td style={{ padding: '1rem', color: 'var(--text)' }}>Amit Singh</td>
              <td style={{ padding: '1rem' }}>Player</td>
              <td style={{ padding: '1rem' }}>Football</td>
              <td style={{ padding: '1rem' }}><span style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>Active</span></td>
              <td style={{ padding: '1rem' }}><button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>View</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default DashboardAdmin;
