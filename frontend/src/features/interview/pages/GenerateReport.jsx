import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { generateReport } from '../services/interview.api';
import { Upload, FileText, User, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

export default function GenerateReport() {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState('');
    const [selfDescription, setSelfDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setError('Please upload your resume PDF.');
            return;
        }
        if (file.type !== 'application/pdf') {
            setError('Resume must be a PDF file.');
            return;
        }

        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobDescription', jobDescription);
        formData.append('selfDescription', selfDescription);

        try {
            const data = await generateReport(formData);
            if (data.interviewReport) {
                navigate(`/report/${data.interviewReport._id}`, { state: { report: data.interviewReport } });
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to generate report. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '40px' }}
            >
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '10px' }}>
                    New Interview <span style={{ color: '#6366f1' }}>Analysis</span>
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
                    Provide your details and let our AI engine prepare your personalized prep guide.
                </p>
            </motion.div>

            <AnimatePresence>
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ 
                            color: '#ef4444', 
                            backgroundColor: 'rgba(239, 68, 68, 0.1)', 
                            padding: '16px', 
                            borderRadius: '12px',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            marginBottom: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}
                    >
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.form 
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    padding: '40px',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px'
                }}
            >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#e2e8f0' }}>
                            <Upload size={18} color="#6366f1" /> Resume (PDF)
                        </label>
                        <div style={{
                            position: 'relative',
                            padding: '20px',
                            border: '2px dashed rgba(99, 102, 241, 0.3)',
                            borderRadius: '16px',
                            backgroundColor: 'rgba(99, 102, 241, 0.02)',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.borderColor = '#6366f1'}
                        onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)'}
                        >
                            <input 
                                type="file" 
                                accept=".pdf" 
                                onChange={(e) => setFile(e.target.files[0])} 
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    opacity: 0,
                                    cursor: 'pointer'
                                }}
                            />
                            <div style={{ pointerEvents: 'none' }}>
                                {file ? (
                                    <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                        <FileText size={24} />
                                        <span style={{ fontWeight: '500' }}>{file.name}</span>
                                    </div>
                                ) : (
                                    <div style={{ color: '#64748b' }}>
                                        Click or drag to upload your resume
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#e2e8f0' }}>
                            <FileText size={18} color="#6366f1" /> Job Description
                        </label>
                        <textarea 
                            value={jobDescription} 
                            onChange={(e) => setJobDescription(e.target.value)} 
                            required 
                            placeholder="Paste the job requirements here..."
                            style={{ 
                                padding: '16px', 
                                borderRadius: '16px', 
                                border: '1px solid rgba(255, 255, 255, 0.1)', 
                                minHeight: '150px',
                                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                                color: 'white',
                                outline: 'none',
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#e2e8f0' }}>
                            <User size={18} color="#6366f1" /> Self Description (Optional)
                        </label>
                        <textarea 
                            value={selfDescription} 
                            onChange={(e) => setSelfDescription(e.target.value)} 
                            placeholder="Tell us about yourself or specify focus areas..."
                            style={{ 
                                padding: '16px', 
                                borderRadius: '16px', 
                                border: '1px solid rgba(255, 255, 255, 0.1)', 
                                minHeight: '100px',
                                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                                color: 'white',
                                outline: 'none',
                                resize: 'vertical'
                            }}
                        />
                    </div>
                </div>

                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    disabled={loading}
                    style={{ 
                        marginTop: '12px',
                        padding: '16px',
                        backgroundColor: '#6366f1',
                        color: 'white',
                        border: 'none',
                        borderRadius: '16px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)'
                    }}
                >
                    {loading ? (
                        <>
                            <Loader2 size={24} className="animate-spin" />
                            AI is analyzing...
                        </>
                    ) : (
                        <>
                            <Sparkles size={24} />
                            Generate Interview Report
                        </>
                    )}
                </motion.button>
            </motion.form>

            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin {
                    animation: spin 1s linear infinite;
                }
            `}</style>
        </div>
    );
}
