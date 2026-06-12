import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { getHistory } from '../../interview/services/interview.api';
import GlassCard from '../../../components/GlassCard';
import { User, Mail, Calendar, BarChart3, FileText, Award, Settings } from 'lucide-react';

export default function Profile() {
  const { user, handleLogout } = useAuth();
  const [stats, setStats] = useState({ total: 0, avgScore: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getHistory();
        const reports = data.reports || [];
        const total = reports.length;
        const avgScore = total > 0
          ? Math.round(reports.reduce((sum, r) => sum + (r.matchScore || 0), 0) / total)
          : 0;
        setStats({ total, avgScore });
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const infoItems = [
    { icon: User, label: 'Full Name', value: user?.name || 'N/A' },
    { icon: Mail, label: 'Email', value: user?.email || 'N/A' },
    { icon: Calendar, label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Recently' },
  ];

  const statCards = [
    { icon: FileText, label: 'Total Reports', value: loading ? '...' : stats.total, color: '#6366f1' },
    { icon: Award, label: 'Avg Match Score', value: loading ? '...' : `${stats.avgScore}%`, color: '#10b981' },
    { icon: BarChart3, label: 'Analyses This Month', value: loading ? '...' : stats.total, color: '#f59e0b' },
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '40px' }}
      >
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>
          Your <span style={{ color: '#6366f1' }}>Profile</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
          Manage your account details and view your activity summary.
        </p>
      </motion.div>

      {/* Profile Card */}
      <GlassCard delay={0.1} padding="40px" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            fontWeight: '800',
            color: 'white',
            flexShrink: 0
          }}>
            {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '1.5rem', fontWeight: '700' }}>{user?.name}</h2>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>{user?.email}</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {infoItems.map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '16px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.04)'
            }}>
              <item.icon size={20} color="#6366f1" style={{ marginRight: '16px', flexShrink: 0 }} />
              <div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
                  {item.label}
                </p>
                <p style={{ margin: '4px 0 0', fontSize: '1rem', fontWeight: '500' }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {statCards.map((s, i) => (
          <GlassCard key={i} delay={0.2 + i * 0.1}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                backgroundColor: `${s.color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color
              }}>
                <s.icon size={22} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: '800' }}>{s.value}</p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>{s.label}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Actions */}
      <GlassCard delay={0.5} padding="32px">
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Settings size={20} color="#6366f1" /> Account Actions
        </h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            style={{
              padding: '12px 28px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              border: '1px solid rgba(239, 68, 68, 0.15)',
              borderRadius: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            Sign Out
          </motion.button>
        </div>
      </GlassCard>
    </div>
  );
}
