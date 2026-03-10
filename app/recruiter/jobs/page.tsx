"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, Edit2, Trash2, Plus, ArrowLeft, Search, X, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function ManageJobs() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingJob, setEditingJob] = useState<any>(null);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs/');
            if (res.ok) setJobs(await res.json());
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this job posting?')) return;
        try {
            const res = await api.delete(`/jobs/${id}/`); // I need to make sure this view exists
            if (res.ok) {
                setJobs(jobs.filter(j => j.id !== id));
                alert('Job deleted');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.put(`/jobs/${editingJob.id}/`, {
                ...editingJob,
                required_skill_names: editingJob.required_skills.map((s: any) => s.name)
            });
            if (res.ok) {
                setEditingJob(null);
                fetchJobs();
                alert('Job updated successfully!');
            }
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px', color: 'var(--primary)' }}>
        <Sparkles className="animate-spin" size={48} />
        <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>SYNCHRONIZING REQUISITIONS...</span>
    </div>;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <div style={{ padding: '120px clamp(20px, 5vw, 80px)', maxWidth: '1200px', margin: '0 auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', flexWrap: 'wrap', gap: '30px' }}>
                    <div>
                        <Link href="/recruiter" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', textDecoration: 'none', marginBottom: '16px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em' }}>
                            <ArrowLeft size={14} /> INTERNAL COMMAND CENTER
                        </Link>
                        <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                            Strategic <span style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Requisitions</span>
                        </h1>
                    </div>
                    <Link href="/recruiter/jobs/create" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', borderRadius: '12px', fontSize: '14px', padding: '12px 24px' }}>
                        <Plus size={18} /> Deploy New Opening
                    </Link>
                </header>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {jobs.map((job, i) => (
                        <motion.div
                            key={job.id}
                            className="glass-card"
                            style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '30px' }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }}
                        >
                            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--glass)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <Briefcase color="var(--primary)" size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '19px', marginBottom: '6px', fontWeight: 700 }}>{job.title}</h3>
                                    <div style={{ display: 'flex', gap: '20px', color: 'rgba(248, 250, 252, 0.4)', fontSize: '13px', fontWeight: 500 }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} color="var(--primary)" /> Optimized: {new Date(job.created_at).toLocaleDateString()}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Search size={14} color="var(--secondary)" /> {job.required_skills.length} Competencies</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    onClick={() => setEditingJob(job)}
                                    className="btn-outline"
                                    style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '10px', fontSize: '14px' }}
                                >
                                    <Edit2 size={16} /> Configuration
                                </button>
                                <button
                                    onClick={() => handleDelete(job.id)}
                                    className="btn-outline"
                                    style={{ padding: '10px 20px', color: 'var(--accent)', borderColor: 'rgba(244, 63, 94, 0.2)', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '10px', fontSize: '14px' }}
                                >
                                    <Trash2 size={16} /> Terminate
                                </button>
                            </div>
                        </motion.div>
                    ))}

                    {jobs.length === 0 && (
                        <div style={{ padding: '100px', textAlign: 'center', color: 'rgba(248, 250, 252, 0.2)', border: '2px dashed var(--border)', borderRadius: '32px' }}>
                            <Briefcase size={64} style={{ marginBottom: '24px', opacity: 0.1 }} />
                            <p style={{ fontSize: '18px', fontWeight: 500 }}>Pipeline remains inactive. Post a requisition to begin global acquisition.</p>
                        </div>
                    )}
                </div>

                {/* Edit Modal */}
                <AnimatePresence>
                    {editingJob && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(12px)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}
                        >
                            <motion.div
                                className="glass-card"
                                style={{ width: '100%', maxWidth: '700px', padding: '48px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', border: '1px solid var(--primary-glow)' }}
                                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                            >
                                <button onClick={() => setEditingJob(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: '10px', padding: '8px', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                                    <div style={{ padding: '12px', background: 'var(--glass)', borderRadius: '14px', border: '1px solid var(--border)' }}><Edit2 color="var(--primary)" size={24} /></div>
                                    <h2 style={{ fontSize: '24px', fontWeight: 800 }}>Requisition Parameters</h2>
                                </div>

                                <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <label style={{ fontSize: '11px', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Identifier / Title</label>
                                        <input
                                            value={editingJob.title}
                                            onChange={e => setEditingJob({ ...editingJob, title: e.target.value })}
                                            placeholder="Ex: Senior Full Stack Engineer"
                                            required
                                        />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <label style={{ fontSize: '11px', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Operational Scope</label>
                                        <textarea
                                            rows={8}
                                            value={editingJob.description}
                                            onChange={e => setEditingJob({ ...editingJob, description: e.target.value })}
                                            placeholder="Define the strategic impact and responsibilities..."
                                            required
                                        />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <label style={{ fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Prerequisite Competencies</label>
                                        <input
                                            value={editingJob.required_skills.map((s: any) => s.name).join(', ')}
                                            onChange={e => {
                                                const names = e.target.value.split(',').map(s => s.trim());
                                                setEditingJob({
                                                    ...editingJob,
                                                    required_skills: names.map(n => ({ name: n }))
                                                });
                                            }}
                                            placeholder="e.g. React, Nodejs, Distributed Systems"
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary" style={{ padding: '16px', marginTop: '12px', borderRadius: '14px', fontWeight: 800, fontSize: '15px' }}>Commit Updates</button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
