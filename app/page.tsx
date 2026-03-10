"use client";
import { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, Loader2, AlertCircle, Sparkles, Code, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'' | 'success' | 'error'>('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRef(useRouter()); // Stable router reference

  // 3D Tilt effect states
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const processFile = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadStatus('');
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('access_token');
      const endpoint = token ? '/resume/upload/' : '/resume/guest-upload/';

      const res = await api.upload(endpoint, formData);
      if (res.ok) {
        const data = await res.json();
        setUploadStatus('success');

        if (!token) {
          // Guest mode: show result preview
          setAnalysisResult(data);
        } else {
          // Logged in: redirect to full profile
          setTimeout(() => router.current.push('/profile'), 1500);
        }
      } else {
        // Try to parse error as JSON, fallback to status text
        let errorMsg = 'Upload failed. Please try again.';
        try {
          const data = await res.json();
          errorMsg = data.error || errorMsg;
        } catch (e) {
          errorMsg = `Server Error (${res.status}): The backend encountered an issue.`;
        }
        setError(errorMsg);
        setUploadStatus('error');
      }
    } catch (err) {
      setError('Network error. Is the backend server running?');
      setUploadStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <>
      <Navbar />
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '120px 20px',
        position: 'relative',
        zIndex: 10
      }}>
        <AnimatePresence mode="wait">
          {!analysisResult ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  color: 'var(--primary)',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '24px',
                  display: 'inline-block',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  backdropFilter: 'blur(4px)'
                }}
              >
                Intelligent Career Assistant
              </motion.div>
              <h1 style={{ 
                fontSize: 'clamp(40px, 8vw, 72px)', 
                marginBottom: '20px', 
                lineHeight: 1.1,
                fontWeight: 800,
                letterSpacing: '-0.04em'
              }}>
                Elevate Your Career with <br />
                <span style={{
                  background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block'
                }}>CareerSphere</span>
              </h1>
              <p style={{ 
                fontSize: 'clamp(16px, 2vw, 20px)', 
                color: 'rgba(248, 250, 252, 0.6)', 
                maxWidth: '700px', 
                margin: '0 auto 60px',
                lineHeight: 1.6 
              }}>
                The most advanced AI-driven platform for elite professionals. Optimize your resume, discover perfect opportunities, and master your next interview with data-backed insights.
              </p>

              <motion.div
                className="glass-card preserve-3d"
                onDragOver={onDragOver}
                onDragLeave={(e) => { onDragLeave(); handleMouseLeave(); }}
                onDrop={onDrop}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  width: '100%',
                  maxWidth: '560px',
                  padding: '60px 40px',
                  position: 'relative',
                  border: `2px dashed ${isDragging ? 'var(--primary)' : 'rgba(255, 255, 255, 0.15)'}`,
                  background: isDragging ? 'rgba(217, 70, 239, 0.05)' : 'var(--surface)',
                  transition: 'border 0.3s ease, background 0.3s ease',
                  cursor: 'pointer',
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d"
                }}
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {!isUploading && (
                    <motion.div
                      key="upload-prompt"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'translateZ(50px)' }}
                    >
                      <motion.div
                        initial={{ y: 0 }}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        style={{
                          width: '80px',
                          height: '80px',
                          borderRadius: '24px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginBottom: '24px',
                          border: '1px solid var(--border)',
                          boxShadow: '0 0 20px rgba(217, 70, 239, 0.2)'
                        }}
                      >
                        <Upload color={isDragging ? 'var(--accent)' : 'var(--primary)'} size={32} />
                      </motion.div>
                      <h3 style={{ fontSize: '24px', marginBottom: '12px', fontWeight: '700' }}>
                        {isDragging ? 'Release to Scan' : 'Drop your Resume'}
                      </h3>
                      <p style={{ color: 'rgba(248, 250, 252, 0.4)', marginBottom: '32px', fontSize: '15px' }}>
                        Securely upload your CV (PDF) for a deep professional analysis
                      </p>

                      {error && (
                        <div style={{
                          color: 'var(--accent)',
                          fontSize: '14px',
                          marginBottom: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          background: 'rgba(244, 63, 94, 0.1)',
                          padding: '10px 20px',
                          borderRadius: '10px'
                        }}>
                          <AlertCircle size={16} /> {error}
                        </div>
                      )}

                      <input
                        type="file"
                        ref={fileInputRef}
                        accept=".pdf"
                        style={{ display: 'none' }}
                        onChange={handleFileUpload}
                      />
                    </motion.div>
                  )}

                  {isUploading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'translateZ(50px)' }}
                    >
                      <div style={{ position: 'relative', marginBottom: '32px' }}>
                        <Loader2 size={64} color="var(--primary)" className="animate-spin" />
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '10px' }}>AI</div>
                      </div>
                      <h3 style={{ fontSize: '22px' }}>Deep Extraction in Progress...</h3>
                      <p style={{ color: 'rgba(255, 255, 255, 0.4)', marginTop: '12px', fontSize: '14px' }}>
                        Our AI is mapping your skills and experience.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ width: '100%', maxWidth: '1000px', textAlign: 'left' }}
            >
              <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 24px',
                    background: 'rgba(20, 184, 166, 0.15)',
                    color: 'var(--accent)',
                    borderRadius: '30px',
                    marginBottom: '24px',
                    border: '1px solid rgba(20, 184, 166, 0.3)',
                    fontWeight: 600
                  }}>
                  <CheckCircle size={18} /> Professional Analysis Complete
                </motion.div>
                <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.04em' }}>Your AI-Optimized <span style={{ color: 'var(--primary)' }}>Profile Report</span></h1>
                <p style={{ color: 'rgba(248, 250, 252, 0.5)', marginTop: '16px', fontSize: '16px' }}>This is an interactive guest preview of your parsed professional data.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px' }}>
                <div className="glass-card" style={{ padding: '40px' }}>
                  <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Sparkles color="var(--primary)" /> {analysisResult.full_name || 'Candidate Name'}
                  </h2>
                  <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
                    <span>{analysisResult.email}</span>
                    <span>•</span>
                    <span>{analysisResult.phone}</span>
                  </div>

                  <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px', color: 'var(--primary)' }}>Professional Summary</h3>
                    <p style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.8)' }}>{analysisResult.summary}</p>
                  </div>

                  <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Briefcase size={18} color="var(--secondary)" /> Experience
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {analysisResult.experience?.slice(0, 3).map((exp: any, i: number) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          style={{ padding: '24px', background: 'var(--glass)', borderRadius: '16px', border: '1px solid var(--border)' }}
                        >
                          <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--foreground)' }}>{exp.title}</div>
                          <div style={{ color: 'var(--primary)', fontSize: '14px', fontWeight: '500', marginTop: '4px' }}>{exp.company} <span style={{ color: 'rgba(255,255,255,0.2)', margin: '0 8px' }}>•</span> {exp.duration}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <button className="btn-primary" style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }} onClick={() => router.current.push('/register')}>
                    Save Profile to Get Started <ArrowRight size={18} />
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div className="glass-card" style={{ padding: '32px' }}>
                    <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Code size={20} color="var(--primary)" /> Skills Found
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {analysisResult.skills?.map((skill: string, i: number) => (
                        <motion.span 
                          key={skill} 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          style={{ 
                            padding: '8px 16px', 
                            background: 'rgba(59, 130, 246, 0.1)', 
                            color: 'var(--primary)', 
                            borderRadius: '30px', 
                            fontSize: '13px',
                            fontWeight: '600',
                            border: '1px solid rgba(59, 130, 246, 0.2)'
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: '32px' }}>
                    <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <GraduationCap size={20} color="var(--secondary)" /> Education
                    </h3>
                    {analysisResult.education?.map((edu: any, i: number) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                        style={{ marginBottom: '16px', borderBottom: i < (analysisResult.education.length - 1) ? '1px solid var(--border)' : 'none', paddingBottom: '12px' }}
                      >
                        <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--foreground)' }}>{edu.degree}</div>
                        <div style={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '13px', marginTop: '4px' }}>{edu.institution} <span style={{ color: 'rgba(255,255,255,0.1)', margin: '0 4px' }}>|</span> {edu.year}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!analysisResult && (
          <div style={{ marginTop: '80px', display: 'flex', gap: '40px', color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>
            <span>Secure & Private</span>
            <span>•</span>
            <span>Instant AI Analysis</span>
            <span>•</span>
            <span>Gemini 1.5 Powered</span>
          </div>
        )}
      </div>
    </>
  );
}
