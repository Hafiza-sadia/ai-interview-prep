import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PlusCircle, Search, Clock, Award, History } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color }) => (
  <motion.div
    whileHover={{ y: -5 }}
    style={{
      backgroundColor: 'rgba(255, 255, 255, 0.03)',
      padding: '24px',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    }}
  >
    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      backgroundColor: `${color}20`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: color
    }}>
      <Icon size={24} />
    </div>
    <div>
      <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>{value}</h3>
      <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{label}</p>
    </div>
  </motion.div>
);

const ActionCard = ({ title, desc, icon: Icon, onClick, primary = false }) => (
  <motion.div
    onClick={onClick}
    whileHover={{ scale: 1.02, backgroundColor: primary ? 'rgba(99, 102, 241, 0.9)' : 'rgba(255, 255, 255, 0.05)' }}
    whileTap={{ scale: 0.98 }}
    style={{
      padding: '32px',
      backgroundColor: primary ? '#6366f1' : 'rgba(255, 255, 255, 0.03)',
      borderRadius: '24px',
      border: primary ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      transition: 'background-color 0.2s'
    }}
  >
    <Icon size={32} color={primary ? 'white' : '#6366f1'} />
    <div>
      <h3 style={{ margin: '0 0 8px 0', fontSize: '1.25rem', fontWeight: '700', color: 'white' }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '0.9rem', color: primary ? 'rgba(255, 255, 255, 0.8)' : '#64748b', lineHeight: '1.5' }}>{desc}</p>
    </div>
  </motion.div>
);

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <header style={{ marginBottom: '40px' }}>
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 8px 0' }}
        >
          Hello, <span style={{ color: '#6366f1' }}>{user?.name || 'there'}</span>!
        </motion.h1>
        <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
          Ready to ace your next interview? Here is what is happening with your prep.
        </p>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginBottom: '40px'
        }}
      >
        <StatCard label="Analyses Done" value="12" icon={Search} color="#6366f1" />
        <StatCard label="Avg. Match Score" value="78%" icon={Award} color="#10b981" />
        <StatCard label="Prep Time" value="4.5h" icon={Clock} color="#f59e0b" />
      </motion.div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '24px' 
      }}>
        <ActionCard 
          primary
          title="New Interview Analysis" 
          desc="Upload a new resume and JD to get instant feedback and a personalized 7-day plan." 
          icon={PlusCircle} 
          onClick={() => navigate('/generate')}
        />
        <ActionCard 
          title="View Past Reports" 
          desc="Review your previous analyses, track your progress, and refine your answers." 
          icon={History} 
          onClick={() => navigate('/history')}
        />
      </div>

      <section style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '24px' }}>Recommended for you</h2>
        <div style={{ 
          backgroundColor: 'rgba(99, 102, 241, 0.05)', 
          padding: '30px', 
          borderRadius: '24px', 
          border: '1px solid rgba(99, 102, 241, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ maxWidth: '60%' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#818cf8' }}>Interview Tip of the Day</h3>
            <p style={{ margin: 0, color: '#94a3b8', lineHeight: '1.6' }}>
              "When asked about a weakness, focus on a real one you've identified and show concrete steps you've taken to improve it. This demonstrates self-awareness and a growth mindset."
            </p>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            style={{ fontSize: '3rem' }}
          >
            💡
          </motion.div>
        </div>
      </section>
    </div>
  );
}
