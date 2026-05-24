import React, { useState } from 'react';
import { Briefcase, FileText, CheckCircle, AlertCircle, Users, ArrowRight, Star } from 'lucide-react';

// જોબ પ્રોફાઇલ્સ અને તેના જરૂરી કીવર્ડ્સ (AI Matching માટે)
const jobProfiles = {
  'frontend': {
    title: 'Frontend Developer (React)',
    requiredSkills: ['react', 'javascript', 'html', 'css', 'tailwind', 'redux', 'typescript'],
  },
  'backend': {
    title: 'Backend Developer (Node.js)',
    requiredSkills: ['node.js', 'express', 'mongodb', 'postgresql', 'rest api', 'jwt', 'javascript'],
  },
  'fullstack': {
    title: 'Full Stack Developer (MERN)',
    requiredSkills: ['react', 'node.js', 'express', 'mongodb', 'javascript', 'redux', 'git'],
  }
};

// કેનબન બોર્ડ (Hiring Pipeline) માટેનો શરૂઆતનો ડમી ડેટા
const initialCandidates = [
  { id: 1, name: 'Zalak Modi', role: 'Full Stack Developer', score: '92%', stage: 'Interview' },
  { id: 2, name: 'Amit Sharma', role: 'Frontend Developer', score: '85%', stage: 'Applied' },
  { id: 3, name: 'Rahul Patel', role: 'Backend Developer', score: '45%', stage: 'Rejected' },
];

export default function App() {
  const [selectedJob, setSelectedJob] = useState('frontend');
  const [resumeText, setResumeText] = useState('');
  const [candidates, setCandidates] = useState(initialCandidates);
  
  // AI Results States
  const [aiScore, setAiScore] = useState(null);
  const [missingSkills, setMissingSkills] = useState([]);
  const [matchedSkills, setMatchedSkills] = useState([]);

  // 🚀 AI resume screening algorithm (Client-side)
  const handleAiScreening = () => {
    if (!resumeText.trim()) {
      alert("Please paste your resume text first!");
      return;
    }

    const jobInfo = jobProfiles[selectedJob];
    const resumeLower = resumeText.toLowerCase();
    
    // સ્કીલ્સ મેચ કરવાનું લોજિક
    let matched = [];
    let missing = [];

    jobInfo.requiredSkills.forEach(skill => {
      if (resumeLower.includes(skill)) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    });

    // સ્કોર ગણતરી (ટકાવારીમાં)
    const scorePercentage = Math.round((matched.length / jobInfo.requiredSkills.length) * 100);
    
    setAiScore(scorePercentage);
    setMatchedSkills(matched);
    setMissingSkills(missing);

    // નવો સ્કેન થયેલો કેન્ડિડેટ પાઇપલાઇનમાં ઉમેરો
    const newCandidate = {
      id: Date.now(),
      name: "New Applicant",
      role: jobInfo.title,
      score: `${scorePercentage}%`,
      stage: scorePercentage >= 60 ? 'Applied' : 'Rejected'
    };
    setCandidates([newCandidate, ...candidates]);
  };

  // પાઇપલાઇન સ્ટેજ બદલવાનું ફંક્શન (Drag-Drop જેવી ઇફેક્ટ માટે બટન ક્લિક)
  const moveCandidate = (id, nextStage) => {
    setCandidates(candidates.map(c => c.id === id ? { ...c, stage: nextStage } : c));
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f1f5f9', minHeight: '100vh', padding: '32px' }}>
      
      {/* Header */}
      <header style={{ marginBottom: '32px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '8px', color: '#1e293b', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Briefcase size={32} color="#2563eb" /> SmartATS: AI Recruitment Platform
        </h1>
        <p style={{ color: '#64748b', marginTop: '6px' }}>AI-powered resume parsing, skill matching, and hiring pipeline visualization</p>
      </header>

      {/* Main Grid: Left (AI Scanner) & Right (Insights) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', marginBottom: '40px' }}>
        
        {/* Left Card - Resume Input */}
        <div style={{ backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={20} color="#2563eb" /> AI Resume Screener
          </h2>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569', marginBottom: '6px' }}>Select Target Job Description</label>
            <select value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '15px' }}>
              <option value="frontend">Frontend Developer (React, Tailwind)</option>
              <option value="backend">Backend Developer (Node.js, MongoDB)</option>
              <option value="fullstack">Full Stack Developer (MERN)</option>
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569', marginBottom: '6px' }}>Paste Resume Text</label>
            <textarea 
              rows="6" 
              placeholder="Paste qualifications, experience, and skills here..." 
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px', resize: 'vertical' }}
            />
          </div>

          <button onClick={handleAiScreening} style={{ width: '100%', backgroundColor: '#2563eb', color: '#fff', padding: '12px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            Analyze with AI <ArrowRight size={18} />
          </button>
        </div>

        {/* Right Card - AI Insights */}
        <div style={{ backgroundColor: '#fff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {aiScore === null ? (
            <div style={{ textAlign: 'center', color: '#94a3b8' }}>
              <Star size={48} style={{ margin: '0 auto 12px auto', display: 'block' }} />
              <p style={{ fontSize: '16px' }}>Run AI analysis to see candidate matching score and deep skill metrics.</p>
            </div>
          ) : (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#0f172a' }}>AI Screening Results</h2>
              
              {/* Score Display */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', backgroundColor: aiScore >= 70 ? '#f0fdf4' : '#fef2f2', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '36px', fontWeight: '800', color: aiScore >= 70 ? '#16a34a' : '#dc2626' }}>{aiScore}%</div>
                <div>
                  <h4 style={{ fontWeight: '600', color: '#1e293b', margin: 0 }}>ATS Match Rating</h4>
                  <p style={{ fontSize: '14px', color: '#64748b', margin: '2px 0 0 0' }}>{aiScore >= 60 ? 'Highly suitable for the role.' : 'Missing core technical stack.'}</p>
                </div>
              </div>

              {/* Matched Skills */}
              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}><CheckCircle size={16} /> Matched Skills ({matchedSkills.length})</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {matchedSkills.map(s => <span key={s} style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: '500', textTransform: 'capitalize' }}>{s}</span>)}
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}><AlertCircle size={16} /> Missing Skills Recommended ({missingSkills.length})</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {missingSkills.map(s => <span key={s} style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: '500', textTransform: 'capitalize' }}>{s}</span>)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Kanban Board - Hiring Pipeline */}
      <h2 style={{ fontSize: '22px', fontWeight: '600', color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Users size={22} color="#2563eb" /> Visual Recruitment Pipeline
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {['Applied', 'Interview', 'Rejected'].map(stage => (
          <div key={stage} style={{ backgroundColor: '#e2e8f0', padding: '16px', borderRadius: '12px', minHeight: '250px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#475569', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stage}</h3>
            
            {candidates.filter(c => c.stage === stage).map(candidate => (
              <div key={candidate.id} style={{ backgroundColor: '#fff', padding: '14px', borderRadius: '8px', marginBottom: '12px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderLeft: `4px solid ${stage === 'Interview' ? '#3b82f6' : stage === 'Applied' ? '#10b981' : '#ef4444'}` }}>
                <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600', color: '#1e293b' }}>{candidate.name}</h4>
                <p style={{ margin: '4px 0', fontSize: '13px', color: '#64748b' }}>{candidate.role}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '600', backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>AI Match: {candidate.score}</span>
                  
                  {/* Action controls to move candidate stages */}
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {stage === 'Applied' && <button onClick={() => moveCandidate(candidate.id, 'Interview')} style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Interview</button>}
                    {stage !== 'Rejected' && <button onClick={() => moveCandidate(candidate.id, 'Rejected')} style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Reject</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

    </div>
  );
}