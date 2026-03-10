"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Save, User as UserIcon, Mail, Phone, Code, Briefcase, GraduationCap, Plus, Trash2, X, Star, FileText, ChevronRight, ExternalLink } from 'lucide-react';

import Link from 'next/link';

export default function Profile() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [polishing, setPolishing] = useState(false);
    const [newSkill, setNewSkill] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile/');
            if (res.ok) {
                const data = await res.json();
                if (!data.full_name && data.user?.username) data.full_name = data.user.username;
                if (!data.email && data.user?.email) data.email = data.user.email;
                setProfile(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        try {
            const res = await api.put('/profile/', {
                ...profile,
                skill_names: profile.skills.map((s: any) => s.name)
            });
            if (res.ok) alert('Profile updated successfully!');
        } catch (error) {
            console.error(error);
        }
    };

    const handlePolish = async () => {
        if (!profile.summary) return alert('Please enter a summary first');
        setPolishing(true);
        try {
            const res = await api.post('/profile/polish/', { summary: profile.summary });
            if (res.ok) {
                const data = await res.json();
                setProfile({ ...profile, summary: data.polished });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setPolishing(false);
        }
    };

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && newSkill.trim()) {
            if (!profile.skills.find((s: any) => s.name.toLowerCase() === newSkill.toLowerCase())) {
                setProfile({ ...profile, skills: [...profile.skills, { name: newSkill.toLowerCase() }] });
            }
            setNewSkill('');
        }
    };

    const removeSkill = (name: string) => {
        setProfile({ ...profile, skills: profile.skills.filter((s: any) => s.name !== name) });
    };

    const addExperience = () => {
        const newExp = { title: '', company: '', duration: '', description: '' };
        setProfile({ ...profile, experience: [newExp, ...(profile.experience || [])] });
    };

    const updateExperience = (index: number, field: string, value: string) => {
        const updated = [...profile.experience];
        updated[index] = { ...updated[index], [field]: value };
        setProfile({ ...profile, experience: updated });
    };

    const removeExperience = (index: number) => {
        setProfile({ ...profile, experience: profile.experience.filter((_: any, i: number) => i !== index) });
    };

    const addEducation = () => {
        const newEdu = { degree: '', institution: '', year: '' };
        setProfile({ ...profile, education: [newEdu, ...(profile.education || [])] });
    };

    const updateEducation = (index: number, field: string, value: string) => {
        const updated = [...profile.education];
        updated[index] = { ...updated[index], [field]: value };
        setProfile({ ...profile, education: updated });
    };

    const removeEducation = (index: number) => {
        setProfile({ ...profile, education: profile.education.filter((_: any, i: number) => i !== index) });
    };

    if (loading) return <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px', color: 'var(--primary)' }}>
        <Sparkles className="animate-spin" size={48} />
        <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>REFINING YOUR PROFESSIONAL SPHERE...</span>
    </div>;

    if (!profile) return <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--accent)', fontWeight: 600 }}>SESSION EXPIRED. PLEASE AUTHENTICATE.</div>;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <div style={{ padding: '120px clamp(20px, 5vw, 80px)', maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(300px, 350px)', gap: '40px', alignItems: 'start', gridAutoFlow: 'row dense' }}>
                    {/* Main Content Area */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
                        <motion.div
                            className="glass-card"
                            style={{ padding: '48px', position: 'relative', overflow: 'hidden' }}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                                <div>
                                    <h2 style={{ fontSize: '32px', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                                        <div style={{ padding: '12px', background: 'var(--glass)', borderRadius: '16px', border: '1px solid var(--border)' }}><UserIcon color="var(--primary)" size={28} /></div>
                                        Professional Narrative
                                    </h2>
                                    <p style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: '15px' }}>Your AI-enhanced professional identity.</p>
                                </div>
                                <button onClick={handleUpdate} className="btn-primary" style={{ padding: '12px 28px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', borderRadius: '14px' }}>
                                    <Save size={20} /> Update Portfolio
                                </button>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <label style={{ fontSize: '11px', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Legal Name</label>
                                    <input value={profile.full_name || ''} onChange={e => setProfile({ ...profile, full_name: e.target.value })} placeholder="Full Name" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <label style={{ fontSize: '11px', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Correspondence</label>
                                    <input value={profile.email || ''} onChange={e => setProfile({ ...profile, email: e.target.value })} placeholder="Email" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <label style={{ fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Direct Contact</label>
                                    <input value={profile.phone || ''} onChange={e => setProfile({ ...profile, phone: e.target.value })} placeholder="Phone" />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <label style={{ fontSize: '11px', color: 'var(--foreground)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, opacity: 0.5 }}>Executive Summary</label>
                                    <button
                                        onClick={handlePolish}
                                        disabled={polishing}
                                        style={{
                                            background: 'var(--glass)',
                                            color: 'var(--primary)',
                                            padding: '8px 16px',
                                            fontSize: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border)',
                                            fontWeight: '700',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {polishing ? 'Optimizing...' : <><Sparkles size={16} /> Enhance with AI</>}
                                    </button>
                                </div>
                                <textarea
                                    rows={6}
                                    value={profile.summary || ''}
                                    onChange={e => setProfile({ ...profile, summary: e.target.value })}
                                    style={{ width: '100%', fontSize: '16px', lineHeight: '1.7', padding: '20px', borderRadius: '16px' }}
                                    placeholder="Tell us about your professional journey..."
                                />
                            </div>
                        </motion.div>

                        {/* Experience Section */}
                        <motion.div
                            className="glass-card"
                            style={{ padding: '48px' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
                                <h3 style={{ fontSize: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800 }}>
                                    <div style={{ padding: '10px', background: 'var(--glass)', borderRadius: '12px', border: '1px solid var(--border)' }}><Briefcase size={24} color="var(--secondary)" /></div>
                                    Career Milestones
                                </h3>
                                <button onClick={addExperience} className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '10px' }}>
                                    <Plus size={16} /> Add Position
                                </button>
                            </div>

                            <div style={{ display: 'grid', gap: '24px' }}>
                                {profile.experience?.map((exp: any, i: number) => (
                                    <motion.div 
                                        key={i} 
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        style={{ padding: '32px', background: 'var(--glass)', borderRadius: '24px', border: '1px solid var(--border)', position: 'relative' }}
                                    >
                                        <button onClick={() => removeExperience(i)} style={{ position: 'absolute', top: '24px', right: '24px', color: 'var(--accent)', opacity: 0.4, background: 'none' }}><Trash2 size={18} /></button>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '20px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Designation</label>
                                                <input value={exp.title} onChange={e => updateExperience(i, 'title', e.target.value)} placeholder="e.g. Senior Software Engineer" />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tenure</label>
                                                <input value={exp.duration} onChange={e => updateExperience(i, 'duration', e.target.value)} placeholder="e.g. 2022 - Present" />
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                                            <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Organization</label>
                                            <input value={exp.company} onChange={e => updateExperience(i, 'company', e.target.value)} placeholder="Microsoft / Google / Startup" />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Core Contributions</label>
                                            <textarea value={exp.description} onChange={e => updateExperience(i, 'description', e.target.value)} rows={3} placeholder="Summarize your key achievements..." />
                                        </div>
                                    </motion.div>
                                ))}
                                {(!profile.experience || profile.experience.length === 0) && (
                                    <div style={{ textAlign: 'center', color: 'rgba(248, 250, 252, 0.2)', padding: '50px', border: '2px dashed var(--border)', borderRadius: '24px' }}>
                                        <Briefcase size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
                                        <p>No career history data available.</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Education Section */}
                        <motion.div
                            className="glass-card"
                            style={{ padding: '48px' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
                                <h3 style={{ fontSize: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800 }}>
                                    <div style={{ padding: '10px', background: 'var(--glass)', borderRadius: '12px', border: '1px solid var(--border)' }}><GraduationCap size={24} color="var(--accent)" /></div>
                                    Academic Profile
                                </h3>
                                <button onClick={addEducation} className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '10px' }}>
                                    <Plus size={16} /> Add Qualification
                                </button>
                            </div>
                            <div style={{ display: 'grid', gap: '16px' }}>
                                {profile.education?.map((edu: any, i: number) => (
                                    <div key={i} className="glass-card" style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr)) auto', gap: '20px', alignItems: 'end', background: 'var(--glass)' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5 }}>Degree / Specialty</label>
                                            <input value={edu.degree} onChange={e => updateEducation(i, 'degree', e.target.value)} placeholder="e.g. Master of Business" />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5 }}>Institution</label>
                                            <input value={edu.institution} onChange={e => updateEducation(i, 'institution', e.target.value)} placeholder="University Name" />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <label style={{ fontSize: '11px', color: 'var(--foreground)', opacity: 0.5 }}>Conferred</label>
                                            <input value={edu.year} onChange={e => updateEducation(i, 'year', e.target.value)} placeholder="2024" />
                                        </div>
                                        <button onClick={() => removeEducation(i)} style={{ paddingBottom: '12px', color: 'var(--accent)', opacity: 0.4, background: 'none' }}><Trash2 size={18} /></button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar Area */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'sticky', top: '120px' }}>
                        <motion.div
                            className="glass-card"
                            style={{ padding: '32px' }}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h3 style={{ fontSize: '18px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700 }}>
                                <Code size={20} color="var(--primary)" /> Skills Analysis
                            </h3>
                            <div style={{ position: 'relative', marginBottom: '24px' }}>
                                <input
                                    placeholder="Add Competency..."
                                    value={newSkill}
                                    onChange={e => setNewSkill(e.target.value)}
                                    onKeyDown={addSkill}
                                    style={{ fontSize: '14px', paddingRight: '40px' }}
                                />
                                <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', padding: '4px', background: 'var(--glass)', borderRadius: '6px' }}><Plus size={14} color="var(--primary)" /></div>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {profile.skills?.map((skill: any, i: number) => (
                                    <motion.span 
                                        key={i} 
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        style={{
                                            background: 'rgba(59, 130, 246, 0.1)',
                                            color: 'var(--primary)',
                                            padding: '8px 14px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            border: '1px solid rgba(59, 130, 246, 0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            fontWeight: '700',
                                            cursor: 'default'
                                        }}>
                                        {skill.name}
                                        <X size={12} style={{ cursor: 'pointer', opacity: 0.5 }} onClick={() => removeSkill(skill.name)} />
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            className="glass-card"
                            style={{ 
                                padding: '32px', 
                                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)',
                                border: '1px solid var(--primary-glow)'
                            }}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0, transition: { delay: 0.1 } }}
                        >
                            <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700 }}>
                                <Star size={20} color="var(--accent)" /> Professional Score
                            </h3>
                            <p style={{ fontSize: '14px', color: 'rgba(248, 250, 252, 0.5)', lineHeight: '1.6', marginBottom: '24px' }}>
                                Your profile ecosystem is {Math.min(100, (profile.skills?.length || 0) * 10 + (profile.experience?.length || 0) * 15)}% optimized for the global market.
                            </p>
                            <Link href="/jobs" className="btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', textDecoration: 'none', padding: '14px', borderRadius: '12px' }}>
                                Browse Opportunities <ChevronRight size={18} />
                            </Link>
                        </motion.div>

                        <motion.div
                            className="glass-card"
                            style={{ padding: '32px', textAlign: 'center' }}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
                        >
                            <FileText size={40} color="var(--primary)" style={{ opacity: 0.2, marginBottom: '16px' }} />
                            <h3 style={{ fontSize: '15px', marginBottom: '12px', fontWeight: 700 }}>Source Document</h3>
                            <button className="btn-outline" style={{ fontSize: '13px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', borderRadius: '10px' }} onClick={() => window.location.href = '/'}>
                                <ExternalLink size={14} /> Re-scan Resume PDF
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
