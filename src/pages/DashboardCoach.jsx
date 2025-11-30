import DashboardLayout from '../components/DashboardLayout';

const DashboardCoach = () => {
  const user = {
    name: 'Coach Sharma',
    title: 'Cricket Head Coach',
    icon: 'fa-user-tie',
    color: 'var(--success)'
  };

  const sidebarItems = [
    { label: 'Dashboard', icon: 'fa-chart-line', active: true },
    { label: 'My Squad', icon: 'fa-people-group' },
    { label: 'Training Sessions', icon: 'fa-stopwatch' },
    { label: 'Performance Reports', icon: 'fa-clipboard-list' }
  ];

  return (
    <DashboardLayout role="Coach" user={user} sidebarItems={sidebarItems}>
      <div className="dashboard-header">
        <h2>Team Overview</h2>
        <button className="btn btn-primary"><i className="fa-solid fa-calendar-plus"></i> Schedule Session</button>
      </div>

      <div className="card-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Squad Size</h3>
            <i className="fa-solid fa-users" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>24</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Players Assigned</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Next Session</h3>
            <i className="fa-solid fa-clock" style={{ color: 'var(--warning)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>Today, 4:00 PM</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}>Batting Practice</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Avg. Attendance</h3>
            <i className="fa-solid fa-check-double" style={{ color: 'var(--accent)', fontSize: '1.5rem' }}></i>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>92%</div>
          <div style={{ color: 'var(--success)', fontSize: '0.9rem' }}><i className="fa-solid fa-arrow-up"></i> +2% this week</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem' }}>Upcoming Training Schedule</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div style={{ background: 'var(--primary)', padding: '0.8rem', borderRadius: '8px', marginRight: '1rem', textAlign: 'center', minWidth: '60px' }}>
                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>NOV</div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>25</div>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '0.2rem' }}>Morning Fitness Drill</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}><i className="fa-solid fa-location-dot"></i> Main Ground • 06:00 AM - 08:00 AM</p>
              </div>
              <button className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Details</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div style={{ background: 'var(--secondary)', padding: '0.8rem', borderRadius: '8px', marginRight: '1rem', textAlign: 'center', minWidth: '60px' }}>
                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>NOV</div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>26</div>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '0.2rem' }}>Net Practice Session</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}><i className="fa-solid fa-location-dot"></i> Indoor Nets • 04:00 PM - 07:00 PM</p>
              </div>
              <button className="btn btn-outline" style={{ fontSize: '0.8rem' }}>Details</button>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem' }}>Top Performers</h3>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', marginRight: '1rem' }}></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>Arjun K.</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Batsman</div>
              </div>
              <div style={{ color: 'var(--success)', fontWeight: 700 }}>9.8</div>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', marginRight: '1rem' }}></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>Vihaan S.</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Bowler</div>
              </div>
              <div style={{ color: 'var(--success)', fontWeight: 700 }}>9.5</div>
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardCoach;
