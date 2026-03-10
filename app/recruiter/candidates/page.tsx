"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Briefcase, ChevronRight, Filter, Download, Mail, ExternalLink, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function RecruiterCandidates() {
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await api.get('/recruiter/applications/');
            if (res.ok) {
                setApplications(await res.json());
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredApplications = applications.filter(app => {
        const matchesSearch = (app.candidate_details?.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (app.job_details?.title || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    if (loading) return <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px', color: 'var(--primary)' }}>
        <Sparkles className="animate-spin" size={48} />
        <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>INDEXING TALENT UNIVERSE...</span>
    </div>;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <div style={{ padding: '120px clamp(20px, 5vw, 80px)', maxWidth: '1400px', margin: '0 auto' }}>
                <header style={{ marginBottom: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
                    <div>
                        <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
                            Talent <span style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Inventory</span>
                        </h1>
                        <p style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: '15px', fontWeight: 500 }}>Global acquisition management across all strategic requisitions.</p>
                    </div>
                </header>

                <div className="glass-card" style={{ padding: '32px', marginBottom: '48px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(248, 250, 252, 0.3)' }} />
                        <input
                            placeholder="Global Search (Candidate / Requisition)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '48px', width: '100%', borderRadius: '14px', fontSize: '14px' }}
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Filter size={18} color="var(--primary)" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            style={{ padding: '12px 24px', borderRadius: '14px', background: 'var(--glass)', border: '1px solid var(--border)', color: 'white', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}
                        >
                            <option value="All">All Operations</option>
                            <option value="Applied">Active Applications</option>
                            <option value="Shortlisted">Shortlisted Talent</option>
                            <option value="Rejected">Declined Profiles</option>
                        </select>
                    </div>
                </div>

                <div style={{ display: 'grid', gap: '24px' }}>
                    <AnimatePresence>
                        {filteredApplications.map((app, i) => (
                            <motion.div
                                key={app.id}
                                className="glass-card"
                                style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '30px' }}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                whileHover={{ borderColor: 'var(--primary)', scale: 1.005 }}
                            >
                                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '16px',
                                        background: 'var(--glass)',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        border: '1px solid var(--border)'
                                    }}>
                                        <User color="var(--primary)" size={28} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '20px', marginBottom: '6px', fontWeight: 700 }}>{app.candidate_details?.full_name || 'Restricted Professional Profile'}</h3>
                                        <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'rgba(248, 250, 252, 0.4)', fontWeight: 500 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Briefcase size={14} color="var(--primary)" /> {app.job_details.title}</span> {/* Corrected: Removed color from Mail since I'm already inside a span */}
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} color="var(--secondary)" /> {app.candidate_details.email || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'wrap' }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '11px', color: 'rgba(248, 250, 252, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px', fontWeight: 700 }}>AI Relevance</div>
                                        <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-1px' }}>{Math.round(app.match_score?.score || 0)}%</div>
                                    </div>

                                    <div style={{
                                        padding: '8px 20px',
                                        borderRadius: '24px',
                                        fontSize: '11px',
                                        fontWeight: 800,
                                        background: 'var(--glass)',
                                        color: app.status === 'Shortlisted' ? 'var(--accent)' : 'var(--foreground)',
                                        border: `1px solid ${app.status === 'Shortlisted' ? 'var(--accent)' : 'var(--border)'}`,
                                        letterSpacing: '0.05em'
                                    }}>
                                        {app.status.toUpperCase()}
                                    </div>

                                    <Link
                                        href={`/recruiter/applications/${app.id}`}
                                        className="btn-primary"
                                        style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', fontSize: '14px', borderRadius: '12px' }}
                                    >
                                        Inspect Profile <ChevronRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredApplications.length === 0 && (
                        <div style={{ padding: '100px', textAlign: 'center', color: 'rgba(248, 250, 252, 0.2)', border: '2px dashed var(--border)', borderRadius: '32px' }}>
                            <User size={64} style={{ opacity: 0.1, marginBottom: '24px' }} />
                            <p style={{ fontSize: '18px', fontWeight: 500 }}>No candidates match current filtration parameters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
