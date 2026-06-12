import { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getReportById } from '../services/interview.api';
import { ArrowLeft, MessageSquare, Send, Code, Target, CheckCircle2, ChevronDown } from 'lucide-react';

export default function ReportDetail() {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [report, setReport] = useState(location.state?.report || null);
    const [loading, setLoading] = useState(!report);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('technical');

    useEffect(() => {
        if (!report) {
            const fetchReport = async () => {
                try {
                    const data = await getReportById(id);
                    setReport(data.report);
                } catch (err) {
                    console.error(err);
                    setError('Report not found or access denied.');
                } finally {
                    setLoading(false);
                }
            };
            fetchReport();
        }
    }, [id, report]);

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '24px' }}>
            <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                style={{ width: '40px', height: '40px', border: '3px solid rgba(99, 102, 241, 0.1)', borderTopColor: '#6366f1', borderRadius: '50%' }}
            />
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', fontWeight: 500, letterSpacing: '0.5px' }}>Synthesizing your personalized guide...</p>
        </div>
    );

    if (error) return (
        <div style={{ textAlign: 'center', padding: '100px' }}>
            <h2 style={{ color: '#ef4444' }}>{error}</h2>
            <button 
                onClick={() => navigate('/history')}
                className="submitBtn"
                style={{ width: 'auto', marginTop: '20px' }}
            >
                Back to History
            </button>
        </div>
    );

    const skillGap = report.skillGap || { matchedSkills: [], missingSkills: [] };
    const technicalQuestions = report.technicalQuestions || [];
    const behavioralQuestions = report.behavioralQuestions || [];
    const preparationPlan = report.preparationPlan || [];

    const tabs = [
        { id: 'technical', label: 'Technical Questions', icon: Code },
        { id: 'behavioral', label: 'Behavioral Questions', icon: MessageSquare },
        { id: 'roadmap', label: '7-Day Road Map', icon: Send }
    ];

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '10px 20px 60px', display: 'flex', flexDirection: 'column' }}>
            
            {/* Header / Back Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <motion.button 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/history')}
                    style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#94a3b8', 
                        cursor: 'pointer', 
                        fontSize: '0.95rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontWeight: '600',
                        transition: 'color 0.2s',
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#f8fafc'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
                >
                    <ArrowLeft size={18} /> Back to Dashboard
                </motion.button>
            </div>

            {/* Layout Grid: Main Content (Tabs+List) + Right Sidebar (Stats) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '50px', alignItems: 'start' }}>
                
                {/* Main Content Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* Horizontal Tabs */}
                    <div style={{ 
                        display: 'flex', gap: '12px', paddingBottom: '16px', 
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                        overflowX: 'auto'
                    }}>
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '10px',
                                    padding: '12px 20px',
                                    backgroundColor: activeTab === tab.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                    color: activeTab === tab.id ? '#818cf8' : '#64748b',
                                    border: '1px solid',
                                    borderColor: activeTab === tab.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseOver={(e) => { if(activeTab !== tab.id) e.currentTarget.style.color = '#f8fafc'; }}
                                onMouseOut={(e) => { if(activeTab !== tab.id) e.currentTarget.style.color = '#64748b'; }}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content Panels */}
                    <div style={{ minHeight: '500px' }}>
                        {activeTab === 'technical' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h2 style={{ fontSize: '1.6rem', fontWeight: '700', margin: 0, color: '#f8fafc' }}>Technical Mastery</h2>
                                    <span style={{ padding: '6px 14px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>
                                        {technicalQuestions.length} core questions
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {technicalQuestions.map((q, i) => <QuestionCard key={`tech-${i}`} data={q} index={i + 1} color="#ef4444" />)}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'behavioral' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h2 style={{ fontSize: '1.6rem', fontWeight: '700', margin: 0, color: '#f8fafc' }}>Behavioral Evaluation</h2>
                                    <span style={{ padding: '6px 14px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>
                                        {behavioralQuestions.length} situational queries
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {behavioralQuestions.map((q, i) => <QuestionCard key={`behav-${i}`} data={q} index={i + 1} color="#8b5cf6" />)}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'roadmap' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h2 style={{ fontSize: '1.6rem', fontWeight: '700', margin: 0, color: '#f8fafc' }}>Preparation Roadmap</h2>
                                    <span style={{ padding: '6px 14px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>
                                        Structured 7-day plan
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {preparationPlan.map((day, i) => (
                                        <div key={i} style={{ 
                                            backgroundColor: 'rgba(255, 255, 255, 0.02)', 
                                            borderRadius: '20px', 
                                            padding: '28px',
                                            border: '1px solid rgba(255, 255, 255, 0.06)',
                                            display: 'flex',
                                            gap: '24px',
                                            alignItems: 'flex-start',
                                            transition: 'transform 0.2sease, backgroundColor 0.2s ease',
                                        }}>
                                            <div style={{ 
                                                minWidth: '54px', height: '54px', borderRadius: '14px', 
                                                backgroundColor: 'rgba(99, 102, 241, 0.08)', color: '#818cf8', 
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '1.1rem', fontWeight: '800',
                                                border: '1px solid rgba(99, 102, 241, 0.2)'
                                            }}>
                                                D{day.day}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <h4 style={{ margin: '0 0 16px 0', fontSize: '1.25rem', fontWeight: '700', color: '#f8fafc', lineHeight: 1.3 }}>{day.focus}</h4>
                                                <ul style={{ margin: 0, paddingLeft: '24px', color: '#cbd5e1', fontSize: '0.95rem', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                    {day.tasks.map((t, idx) => (
                                                        <li key={idx} style={{ color: '#94a3b8' }}>{t}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar - Score & Stats */}
                <div style={{ position: 'sticky', top: '20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* Match Score Card */}
                    <div style={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.02)', 
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        borderRadius: '24px', 
                        padding: '32px 24px',
                        display: 'flex', flexDirection: 'column', alignItems: 'center'
                    }}>
                        <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px', fontWeight: 600 }}>
                            Match Score Analysis
                        </h4>
                        <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '24px' }}>
                            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', filter: 'drop-shadow(0 0 12px rgba(34,197,94,0.2))' }}>
                                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                                <motion.circle 
                                    cx="50" cy="50" r="45" fill="none" 
                                    stroke={report.matchScore >= 80 ? '#10b981' : report.matchScore >= 60 ? '#f59e0b' : '#ef4444'} 
                                    strokeWidth="8"
                                    strokeDasharray="283"
                                    initial={{ strokeDashoffset: 283 }}
                                    animate={{ strokeDashoffset: 283 - (283 * report.matchScore) / 100 }}
                                    transition={{ duration: 1.8, ease: "easeOut", delay: 0.2 }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div style={{ 
                                position: 'absolute', 
                                top: 0, left: 0, width: '100%', height: '100%', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexDirection: 'column'
                            }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f8fafc', lineHeight: 1 }}>
                                    {report.matchScore}<span style={{ fontSize: '1.2rem', color: '#94a3b8' }}>%</span>
                                </span>
                            </div>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.95rem', color: report.matchScore >= 80 ? '#10b981' : report.matchScore >= 60 ? '#f59e0b' : '#ef4444', fontWeight: '600', textAlign: 'center' }}>
                            {report.matchScore >= 80 ? 'Exceptional fit for this role' : report.matchScore >= 60 ? 'Strong potential with prep' : 'Significant gaps identified'}
                        </p>
                    </div>

                    {/* Skill Gaps Card */}
                    <div style={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.02)', 
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        borderRadius: '24px', 
                        padding: '28px 24px'
                    }}>
                        <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px', fontWeight: 600 }}>
                            Critical Skill Gaps
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {skillGap.missingSkills.length === 0 && (
                                <p style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>No critical missing skills identified.</p>
                            )}
                            {skillGap.missingSkills.map((skill, i) => (
                                <div key={`missing-${i}`} style={{ 
                                    fontSize: '0.9rem', 
                                    lineHeight: '1.5',
                                    padding: '14px 18px', 
                                    borderRadius: '12px', 
                                    backgroundColor: 'rgba(239, 68, 68, 0.06)', 
                                    color: '#fca5a5',
                                    border: '1px solid rgba(239, 68, 68, 0.15)',
                                    fontWeight: '500',
                                    wordBreak: 'break-word'
                                }}>
                                    {skill}
                                </div>
                            ))}
                        </div>

                        <h4 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', margin: '32px 0 20px', fontWeight: 600 }}>
                            Verified Strengths
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {skillGap.matchedSkills.length === 0 && (
                                <p style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>Review resume formatting, strengths not clearly extracted.</p>
                            )}
                            {skillGap.matchedSkills.map((skill, i) => (
                                <div key={`matched-${i}`} style={{ 
                                    fontSize: '0.9rem', 
                                    lineHeight: '1.5',
                                    padding: '12px 18px', 
                                    borderRadius: '12px', 
                                    backgroundColor: 'rgba(16, 185, 129, 0.06)', 
                                    color: '#6ee7b7',
                                    border: '1px solid rgba(16, 185, 129, 0.15)',
                                    fontWeight: '500',
                                    wordBreak: 'break-word'
                                }}>
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

const QuestionCard = ({ data, index, color }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div 
            layout
            style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.02)', 
                borderRadius: '16px', 
                border: '1px solid rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)'}
        >
            <div 
                onClick={() => setIsOpen(!isOpen)}
                style={{ 
                    padding: '24px', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '24px',
                    userSelect: 'none'
                }}
            >
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flex: 1 }}>
                    <span style={{ 
                        fontSize: '0.8rem', 
                        fontWeight: '800', 
                        color: color, 
                        backgroundColor: `${color}15`,
                        boxShadow: `0 0 0 1px ${color}30`,
                        padding: '6px 10px',
                        borderRadius: '8px',
                        display: 'inline-block',
                        flexShrink: 0,
                        marginTop: '2px'
                    }}>
                        Q{index}
                    </span>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '500', lineHeight: '1.5', color: '#f8fafc' }}>
                        {data.question}
                    </h4>
                </div>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }} style={{ flexShrink: 0, marginTop: '4px' }}>
                    <ChevronDown size={22} color="#64748b" />
                </motion.div>
            </div>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}
                    >
                        <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '28px', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                            <div>
                                <h5 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#818cf8', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                                    <Target size={16} /> Interviewer's Intention
                                </h5>
                                <p style={{ margin: 0, fontSize: '1rem', color: '#94a3b8', lineHeight: '1.6' }}>{data.intention}</p>
                            </div>
                            <div>
                                <h5 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#34d399', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                                    <CheckCircle2 size={16} /> Recommended Structure
                                </h5>
                                <p style={{ margin: 0, fontSize: '1rem', color: '#cbd5e1', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>{data.answer}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};
