import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getHistory } from '../services/interview.api';
import { Search, ChevronRight, Calendar, Briefcase } from 'lucide-react';

export default function History() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getHistory();
                setReports(data.reports || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const filteredReports = reports.filter(r => 
        (r.jobDescription || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-end', 
                marginBottom: '40px',
                gap: '20px',
                flexWrap: 'wrap'
            }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Your Reports</h1>
                    <p style={{ color: '#94a3b8' }}>Review track and improve your interview performance over time.</p>
                </div>
                
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input 
                            type="text" 
                            placeholder="Search reports..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                padding: '12px 12px 12px 40px',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                color: 'white',
                                width: '250px',
                                outline: 'none',
                                focus: { borderColor: '#6366f1' }
                            }}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
                    <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        style={{ width: '40px', height: '40px', border: '3px solid rgba(99, 102, 241, 0.1)', borderTopColor: '#6366f1', borderRadius: '50%' }}
                    />
                </div>
            ) : filteredReports.length === 0 ? (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ 
                        textAlign: 'center', 
                        padding: '80px 40px', 
                        backgroundColor: 'rgba(255, 255, 255, 0.02)', 
                        borderRadius: '32px',
                        border: '2px dashed rgba(255, 255, 255, 0.05)'
                    }}
                >
                    <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📦</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '10px' }}>No reports found</h3>
                    <p style={{ color: '#64748b', marginBottom: '30px' }}>
                        {searchTerm ? 'Try a different search term or check all reports.' : 'You haven\'t generated any reports yet. Start your first analysis now!'}
                    </p>
                    {!searchTerm && (
                        <button 
                            onClick={() => navigate('/generate')}
                            style={{
                                padding: '12px 24px',
                                backgroundColor: '#6366f1',
                                color: 'white',
                                border: 'none',
                                borderRadius: '12px',
                                fontWeight: '700',
                                cursor: 'pointer'
                            }}
                        >
                            + Generate First Report
                        </button>
                    )}
                </motion.div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <AnimatePresence>
                        {filteredReports.map((report, index) => (
                            <motion.div 
                                key={report._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.01, backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
                                onClick={() => navigate(`/report/${report._id}`, { state: { report } })}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                                    padding: '24px 32px',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                                    <div style={{ 
                                        width: '56px', height: '56px', borderRadius: '16px', 
                                        backgroundColor: report.matchScore >= 70 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: report.matchScore >= 70 ? '#10b981' : '#f59e0b',
                                        fontSize: '1.25rem', fontWeight: '800'
                                    }}>
                                        {report.matchScore}%
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '700', maxWidth: '500px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {(report.jobDescription || 'Untitled report').substring(0, 80)}...
                                        </h4>
                                        <div style={{ display: 'flex', gap: '20px', color: '#64748b', fontSize: '0.9rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Calendar size={14} /> {new Date(report.createdAt).toLocaleDateString()}
                                            </span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Briefcase size={14} /> Full Time
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight size={24} color="#64748b" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
