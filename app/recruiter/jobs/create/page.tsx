"use client";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Briefcase, FileText, PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateJob() {
    const [formData, setFormData] = useState({ title: '', description: '', company: 'Local Corp', required_skill_names: [] as string[] });
    const [isGenerating, setIsGenerating] = useState(false);
    const [newSkill, setNewSkill] = useState('');
    const router = useRouter();

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (newSkill.trim() && !formData.required_skill_names.includes(newSkill.trim().toLowerCase())) {
                setFormData({ ...formData, required_skill_names: [...formData.required_skill_names, newSkill.trim().toLowerCase()] });
                setNewSkill('');
            }
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setFormData({ ...formData, required_skill_names: formData.required_skill_names.filter(s => s !== skillToRemove) });
    };

    const handleGenerateAI = async () => {
        if (!formData.title) return alert('Please enter a Job Title first');
        setIsGenerating(true);
        try {
            const res = await api.post('/recruiter/generate-jd/', { title: formData.title });
            const data = await res.json();
            if (res.ok) {
                setFormData({
                    ...formData,
                    description: data.description
                });
            } else {
                alert(data.error || 'Failed to generate JD');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to connect to AI service');
        } finally {
            setIsGenerating(false);
        }
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/jobs/', formData);
            if (res.ok) router.push('/recruiter');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <div style={{ padding: '120px clamp(20px, 5vw, 80px)', maxWidth: '900px', margin: '0 auto' }}>
                <Link href="/recruiter/jobs" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em' }}>
                    <ArrowLeft size={14} /> INTERNAL REQUISITIONS
                </Link>
                <motion.div
                    className="glass-card"
                    style={{ padding: '48px', position: 'relative', border: '1px solid var(--primary-glow)' }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }} />
                    <h2 style={{ marginBottom: '48px', display: 'flex', alignItems: 'center', gap: '16px', fontSize: '28px', fontWeight: 800 }}>
                        <Briefcase color="var(--primary)" size={28} /> Deploy New Position
                    </h2>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <label style={{ fontSize: '11px', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Identifier / Requisition Title</label>
                            <input
                                placeholder="Ext: Lead Software Architect (Internal)"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                style={{ borderRadius: '12px', padding: '14px 18px' }}
                                required
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <label style={{ fontSize: '11px', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Strategic Operational Scope</label>
                                <button
                                    type="button"
                                    onClick={handleGenerateAI}
                                    disabled={isGenerating}
                                    style={{
                                        background: 'var(--glass)',
                                        color: 'white',
                                        padding: '8px 16px',
                                        fontSize: '11px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        borderRadius: '10px',
                                        border: '1px solid var(--primary)',
                                        fontWeight: 800,
                                        letterSpacing: '0.05em',
                                        cursor: isGenerating ? 'wait' : 'pointer'
                                    }}
                                >
                                    {isGenerating ? 'ANALYZING MARKET DATA...' : <><Sparkles size={14} color="var(--primary)" /> AI GENERATE DESCRIPTION</>}
                                </button>
                            </div>
                            <textarea
                                rows={10}
                                placeholder="Define the core mission and strategic impact of this role..."
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                style={{ borderRadius: '16px', padding: '18px' }}
                                required
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <label style={{ fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Core Competencies (Press Enter)</label>
                            <input
                                placeholder="Ex: React, Kubernetes, Distributed Systems"
                                value={newSkill}
                                onChange={e => setNewSkill(e.target.value)}
                                onKeyDown={addSkill}
                                style={{ borderRadius: '12px', padding: '14px 18px' }}
                            />
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
                                <AnimatePresence>
                                    {formData.required_skill_names.map((skill, index) => (
                                        <motion.span 
                                            key={skill} 
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1, transition: { delay: index * 0.05 } }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            style={{
                                                background: 'var(--glass)',
                                                color: 'white',
                                                padding: '8px 18px',
                                                borderRadius: '12px',
                                                fontSize: '12px',
                                                border: '1px solid var(--border)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                fontWeight: 700
                                            }}
                                        >
                                            {skill.toUpperCase()}
                                            <span style={{ cursor: 'pointer', color: 'var(--accent)', fontSize: '16px' }} onClick={() => removeSkill(skill)}>×</span>
                                        </motion.span>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ padding: '18px', fontSize: '15px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', borderRadius: '14px', marginTop: '20px' }}>
                            <PlusCircle size={20} /> COMMENCE ACQUISITION
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
