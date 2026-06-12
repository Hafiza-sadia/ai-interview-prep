import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, FileText, Target, Calendar, Shield, 
  ChevronRight, ArrowRight, BarChart3, Brain 
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' }
  })
};

const features = [
  { icon: Brain, title: 'AI-Powered Analysis', desc: 'Gemini AI analyzes your resume against any job description in seconds.' },
  { icon: Target, title: 'Skill Gap Detection', desc: 'Instantly see matched and missing skills with actionable suggestions.' },
  { icon: FileText, title: 'Custom Q&A Prep', desc: 'Get personalized technical and behavioral questions with master answers.' },
  { icon: Calendar, title: '7-Day Prep Plan', desc: 'A structured daily plan to maximize your interview readiness.' },
  { icon: BarChart3, title: 'Match Scoring', desc: 'Get a compatibility percentage to gauge your fit for any role.' },
  { icon: Shield, title: 'Secure & Private', desc: 'Your data is encrypted and never shared. Your career, your control.' },
];

const stats = [
  { value: '10K+', label: 'Reports Generated' },
  { value: '95%', label: 'User Satisfaction' },
  { value: '< 30s', label: 'Analysis Time' },
  { value: '7-Day', label: 'Prep Plans' },
];

export default function LandingPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#05070a', 
      color: '#fff',
      fontFamily: "'Inter', sans-serif",
      overflow: 'hidden'
    }}>
      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 60px',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: 'rgba(5, 7, 10, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)'
        }}
      >
        <div style={{ 
          fontSize: '1.4rem', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          INTERVIEW AI
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Link to="/login" style={{ 
            color: '#94a3b8', 
            fontWeight: '500', 
            fontSize: '0.95rem',
            transition: 'color 0.2s'
          }}>
            Log In
          </Link>
          <Link to="/register" style={{
            padding: '10px 24px',
            backgroundColor: '#6366f1',
            color: 'white',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: '0.95rem',
            transition: 'all 0.2s'
          }}>
            Get Started
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '120px 40px 80px',
        position: 'relative'
      }}>
        {/* Background Glow */}
        <div style={{
          position: 'absolute',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)',
          top: '10%', left: '50%', transform: 'translateX(-50%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '800px', position: 'relative', zIndex: 2 }}>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              borderRadius: '50px',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              color: '#818cf8',
              fontSize: '0.85rem',
              fontWeight: '600',
              marginBottom: '32px'
            }}
          >
            <Sparkles size={16} /> Powered by Google Gemini AI
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: '800',
              lineHeight: '1.1',
              letterSpacing: '-1.5px',
              marginBottom: '24px'
            }}
          >
            Ace Every Interview{' '}
            <span style={{
              background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              With AI
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{
              fontSize: '1.2rem',
              color: '#94a3b8',
              lineHeight: '1.7',
              maxWidth: '600px',
              margin: '0 auto 40px'
            }}
          >
            Upload your resume, paste a job description, and get a personalized 
            interview prep kit — complete with questions, answers, and a 7-day plan.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/register" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 32px',
              backgroundColor: '#6366f1',
              color: 'white',
              borderRadius: '14px',
              fontWeight: '700',
              fontSize: '1.1rem',
              boxShadow: '0 12px 30px -6px rgba(99, 102, 241, 0.4)',
              transition: 'all 0.2s'
            }}>
              Start Free <ArrowRight size={20} />
            </Link>
            <Link to="/login" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 32px',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              color: '#e2e8f0',
              borderRadius: '14px',
              fontWeight: '600',
              fontSize: '1.1rem',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              transition: 'all 0.2s'
            }}>
              I have an account
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Row */}
      <section style={{ padding: '0 60px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '20px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                textAlign: 'center',
                padding: '28px 20px',
                backgroundColor: 'rgba(255, 255, 255, 0.025)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#6366f1' }}>{s.value}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '80px 60px', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-1px', marginBottom: '16px' }}>
            Everything You Need to{' '}
            <span style={{ color: '#6366f1' }}>Prepare</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
            Our AI engine does the heavy lifting so you can focus on what matters — landing the job.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, borderColor: 'rgba(99, 102, 241, 0.2)' }}
              style={{
                padding: '32px',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px', color: '#6366f1'
              }}>
                <f.icon size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 60px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
          bottom: '0', left: '50%', transform: 'translateX(-50%)',
          pointerEvents: 'none'
        }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            maxWidth: '700px',
            margin: '0 auto',
            padding: '60px',
            backgroundColor: 'rgba(99, 102, 241, 0.06)',
            borderRadius: '32px',
            border: '1px solid rgba(99, 102, 241, 0.1)',
            position: 'relative', zIndex: 2
          }}
        >
          <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '16px', letterSpacing: '-0.5px' }}>
            Ready to Get Started?
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginBottom: '32px', lineHeight: '1.6' }}>
            Join thousands of professionals who've transformed their interview game with AI.
          </p>
          <Link to="/register" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '16px 36px',
            backgroundColor: '#6366f1',
            color: 'white',
            borderRadius: '14px',
            fontWeight: '700',
            fontSize: '1.1rem',
            boxShadow: '0 12px 30px -6px rgba(99, 102, 241, 0.4)',
          }}>
            Create Free Account <ChevronRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 60px',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#475569',
        fontSize: '0.85rem'
      }}>
        <span>© 2026 Interview AI. Built with ❤️</span>
        <span style={{
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: '700'
        }}>
          INTERVIEW AI
        </span>
      </footer>
    </div>
  );
}
