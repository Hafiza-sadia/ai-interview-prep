import { motion } from 'framer-motion';

export default function Spinner({ size = 44, label = 'Loading...' }) {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '16px',
      padding: '60px 0'
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        style={{
          width: size,
          height: size,
          border: '3px solid rgba(99, 102, 241, 0.1)',
          borderTopColor: '#6366f1',
          borderRadius: '50%'
        }}
      />
      {label && (
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>{label}</p>
      )}
    </div>
  );
}
