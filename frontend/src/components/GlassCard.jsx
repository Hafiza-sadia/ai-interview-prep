import { motion } from 'framer-motion';

export default function GlassCard({ 
  children, 
  hover = true,
  delay = 0, 
  padding = '28px',
  style = {},
  onClick,
  className = ''
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={hover ? { y: -4, borderColor: 'rgba(99, 102, 241, 0.15)' } : undefined}
      onClick={onClick}
      className={className}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.025)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: '20px',
        padding,
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
    >
      {children}
    </motion.div>
  );
}
