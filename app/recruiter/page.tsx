"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion } from 'framer-motion';
import { Users, Briefcase, BarChart3, TrendingUp, Filter, Plus, Upload, Search, ChevronRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function RecruiterDashboard() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<any>(null);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [logoFile, setLogoFile] = useState<File | null>(null);

    useEffect(() => {
        fetchStats();
        fetchProfile();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/recruiter/analytics/');
            if (res.ok) setStats(await res.json());
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile/');
            if (res.ok) setProfile(await res.json());
        } catch (error) {
            console.error(error);
        }
    };

    const handleStatusUpdate = async (appId: number, status: string) => {
        try {
            const res = await api.post(`/recruiter/applications/${appId}/status/`, { status });
            if (res.ok) {
                alert(`Candidate ${status}ed successfully! Email sent.`);
                fetchStats();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleProfileSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            let res;
            if (logoFile) {
                const formData = new FormData();
                formData.append('logo', logoFile);
                formData.append('company_name', profile.company_name || '');
                formData.append('industry', profile.industry || '');
                res = await api.upload('/profile/', formData, 'PUT');
            } else {
                res = await api.put('/profile/', {
                    company_name: profile.company_name || '',
                    industry: profile.industry || ''
                });
            }
            if (res.ok) {
                setIsEditingProfile(false);
                alert('Profile updated!');
                fetchProfile();
            } else {
                const err = await res.json();
                alert('Failed to update profile: ' + JSON.stringify(err));
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Chart Data
    const pieData = {
        labels: ['Shortlisted', 'Applied', 'Rejected'],
        datasets: [{
            data: [
                stats?.recent_applications?.filter((a: any) => a.status === 'Shortlisted').length || 0,
                stats?.recent_applications?.filter((a: any) => a.status === 'Applied').length || 0,
                stats?.recent_applications?.filter((a: any) => a.status === 'Rejected').length || 0
            ],
            backgroundColor: ['#10b981', '#6366f1', '#f43f5e'],
            borderColor: 'rgba(255,255,255,0.1)',
        }]
    };

    const barData = {
        labels: ['Python', 'React', 'NodeJS', 'Django', 'AWS'],
        datasets: [{
            label: 'Applicant Skill Trend',
            data: [12, 19, 3, 5, 2],
            backgroundColor: 'rgba(99, 102, 241, 0.5)',
            borderColor: 'var(--primary)',
            borderWidth: 1,
        }]
    };

    if (loading) return <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px', color: 'var(--primary)' }}>
        <Sparkles className="animate-spin" size={48} />
        <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>CALIBRATING ANALYTICS SPHERE...</span>
    </div>;

    const cards = [
        { title: 'Total Candidates', value: stats?.total_candidates || 0, icon: <Users size={22} color="var(--primary)" />, trend: '+12% Monthly' },
        { title: 'Active Vacancies', value: stats?.total_jobs || 0, icon: <Briefcase size={22} color="var(--secondary)" />, trend: '3 New Openings' },
        { title: 'Average Compatibility', value: `${stats?.avg_score || 0}%`, icon: <BarChart3 size={22} color="var(--accent)" />, trend: 'High Quality' },
        { title: 'Processing Ratio', value: '94.2%', icon: <TrendingUp size={22} color="#14b8a6" />, trend: 'Optimal Flow' },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <div style={{ padding: '120px clamp(20px, 5vw, 80px)', maxWidth: '1400px', margin: '0 auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', flexWrap: 'wrap', gap: '30px' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                            {profile?.logo && (
                                <div style={{ padding: '4px', background: 'var(--glass)', borderRadius: '14px', border: '1px solid var(--border)' }}>
                                    <img src={profile.logo.startsWith('http') ? profile.logo : `http://localhost:8000${profile.logo}`} alt="Logo" style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }} />
                                </div>
                            )}
                            <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, letterSpacing: '-0.03em' }}>
                                Recruiting <span style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Workspace</span>
                            </h1>
                        </div>
                        <p style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: '15px', fontWeight: 500 }}>Global operations for <span style={{ color: 'var(--foreground)' }}>{profile?.company_name || 'Organization Name'}</span></p>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <Link href="/recruiter/candidates" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', borderRadius: '10px', fontSize: '14px' }}>
                            <Users size={16} /> Talent Hub
                        </Link>
                        <Link href="/recruiter/jobs" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', borderRadius: '10px', fontSize: '14px' }}>
                            <Search size={16} /> Active Roles
                        </Link>
                        <button onClick={() => setIsEditingProfile(!isEditingProfile)} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '10px', fontSize: '14px' }}>
                            {isEditingProfile ? 'Close Settings' : 'Organization Settings'}
                        </button>
                        <Link href="/recruiter/jobs/create" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', borderRadius: '10px', fontSize: '14px' }}>
                            <Plus size={16} /> New Requisition
                        </Link>
                    </div>

                </header>

                {isEditingProfile && (
                    <motion.div
                        className="glass-card"
                        style={{ padding: '40px', marginBottom: '48px' }}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                    >
                        <h3 style={{ marginBottom: '24px' }}>Company Profile Management</h3>
                        <form onSubmit={handleProfileSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Company Name</label>
                                <input
                                    value={profile?.company_name || ''}
                                    onChange={e => setProfile({ ...profile, company_name: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Industry</label>
                                <input
                                    value={profile?.industry || ''}
                                    onChange={e => setProfile({ ...profile, industry: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Company Logo</label>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                    <input type="file" onChange={e => setLogoFile(e.target.files?.[0] || null)} style={{ border: 'none', padding: 0 }} />
                                    {profile?.logo && <span style={{ fontSize: '12px', color: 'var(--primary)' }}>Already Uploaded</span>}
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <button type="submit" className="btn-primary" style={{ width: '200px' }}>Save Changes</button>
                            </div>
                        </form>
                    </motion.div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            className="glass-card"
                            style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, transition: { delay: i * 0.1 } }}
                            whileHover={{ y: -5 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--glass)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    {card.icon}
                                </div>
                                <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '800', background: 'rgba(20, 184, 166, 0.1)', padding: '4px 10px', borderRadius: '20px' }}>{card.trend}</span>
                            </div>
                            <h4 style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: '13px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>{card.title}</h4>
                            <p style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em' }}>{card.value}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                    <motion.div
                        className="glass-card"
                        style={{ padding: '40px' }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <h3 style={{ marginBottom: '32px', fontSize: '20px', fontWeight: 700 }}>Pipeline Activity</h3>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 12px', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                                        <th style={{ padding: '0 10px 10px' }}>Talent Source</th>
                                        <th style={{ padding: '0 10px 10px' }}>Target Role</th>
                                        <th style={{ padding: '0 10px 10px' }}>Global Match</th>
                                        <th style={{ padding: '0 10px 10px' }}>Strategic Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats?.recent_applications?.map((app: any, i: number) => (
                                        <tr key={i} style={{ background: 'var(--glass)', borderRadius: '12px' }}>
                                            <td style={{ padding: '16px 20px', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>
                                                <Link href={`/recruiter/applications/${app.id}`} style={{ color: 'var(--foreground)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                                                    {app.candidate_name || 'Restricted Profile'} <ChevronRight size={14} color="var(--primary)" />
                                                </Link>
                                            </td>
                                            <td style={{ padding: '16px 10px', fontSize: '14px', color: 'rgba(248, 250, 252, 0.6)', fontWeight: 500 }}>{app.job_details.title}</td>
                                            <td style={{ padding: '16px 10px', fontSize: '14px', fontWeight: '800', color: 'var(--primary)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                                                        <div style={{ width: `${app.match_score?.score || 0}%`, height: '100%', background: 'var(--primary)' }} />
                                                    </div>
                                                    {Math.round(app.match_score?.score || 0)}%
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 20px', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    {app.status === 'Applied' ? (
                                                        <>
                                                            <button onClick={() => handleStatusUpdate(app.id, 'Shortlisted')} style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'white', padding: '6px 12px', fontSize: '11px', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '6px', fontWeight: 700 }}>SHORTLIST</button>
                                                            <button onClick={() => handleStatusUpdate(app.id, 'Rejected')} style={{ background: 'rgba(244, 63, 94, 0.1)', color: 'white', padding: '6px 12px', fontSize: '11px', border: '1px solid rgba(244,63,94,0.3)', borderRadius: '6px', fontWeight: 700 }}>DECLINE</button>
                                                        </>
                                                    ) : (
                                                        <span style={{ fontSize: '11px', fontWeight: 800, padding: '4px 10px', borderRadius: '4px', background: app.status === 'Shortlisted' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(244, 63, 94, 0.15)', color: app.status === 'Shortlisted' ? 'var(--accent)' : 'var(--accent)' }}>
                                                            {app.status?.toUpperCase()}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        <motion.div className="glass-card" style={{ padding: '32px' }} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>Application Flow</h3>
                            <div style={{ height: '300px' }}>
                                <Pie data={pieData} options={{ maintainAspectRatio: false }} />
                            </div>
                        </motion.div>
                        <motion.div className="glass-card" style={{ padding: '32px' }} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.1 } }}>
                            <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>Skill Distribution</h3>
                            <div style={{ height: '200px' }}>
                                <Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { display: false }, x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 10 } } } } }} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
