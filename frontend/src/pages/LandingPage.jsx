import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '📄',
      title: 'Resume Analyzer',
      desc: 'Upload your resume and get instant AI feedback and improvement tips',
    },
    {
      icon: '💻',
      title: 'GitHub Analyzer',
      desc: 'Analyze your projects, commits, and coding activity automatically',
    },
    {
      icon: '🎯',
      title: 'Readiness Score',
      desc: 'Get a personalized 0–100 internship readiness score instantly',
    },
  ];

  return (
    <div style={{
      fontFamily: 'sans-serif',
      background: 'linear-gradient(160deg, #0A1F44 0%, #0F2D6B 60%, #0A1F44 100%)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* ── Navbar ── */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 64px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>
          ResumeBooster<span style={{ color: '#38BDF8' }}>AI</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              padding: '10px 28px',
              background: 'transparent',
              border: '1.5px solid rgba(255,255,255,0.3)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
            }}>
            Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            style={{
              padding: '10px 28px',
              background: '#38BDF8',
              border: 'none',
              borderRadius: '8px',
              color: '#0A1F44',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
            }}>
            Sign Up Free
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 32px',
      }}>

        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(56,189,248,0.12)',
          border: '1px solid rgba(56,189,248,0.3)',
          borderRadius: '100px',
          padding: '6px 20px',
          marginBottom: '40px',
        }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#38BDF8' }} />
          <span style={{ fontSize: '12px', color: '#38BDF8', fontWeight: '500' }}>
            AI-Powered Resume Analysis Platform
          </span>
        </div>

        {/* Headline */}
        <div style={{
          fontSize: '56px',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.15',
          marginBottom: '20px',
          maxWidth: '720px',
        }}>
          Boost Your Resume.
          <br />
          <span style={{ color: '#38BDF8' }}>Land Your Internship.</span>
        </div>

        {/* Subtitle */}
        <div style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: '1.8',
          maxWidth: '500px',
          marginBottom: '48px',
        }}>
          Get your personalized Internship Readiness Score, detect skill gaps,
          and receive AI-powered suggestions to make your resume stand out.
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}>
          <button
            onClick={() => navigate('/signup')}
            style={{
              padding: '15px 40px',
              background: '#38BDF8',
              border: 'none',
              borderRadius: '10px',
              color: '#0A1F44',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}>
            Get My Score Free
          </button>
          <button
            onClick={() => navigate('/login')}
            style={{
              padding: '15px 40px',
              background: 'transparent',
              border: '1.5px solid rgba(255,255,255,0.25)',
              borderRadius: '10px',
              color: '#fff',
              fontSize: '15px',
              fontWeight: '500',
              cursor: 'pointer',
            }}>
            Login
          </button>
        </div>

        {/* Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          maxWidth: '720px',
          width: '100%',
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '28px 22px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{f.icon}</div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#fff',
                marginBottom: '8px',
              }}>
                {f.title}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.45)',
                lineHeight: '1.7',
              }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Footer ── */}
      <div style={{
        textAlign: 'center',
        padding: '24px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
          © 2026 ResumeBoosterAI. All rights reserved.
        </span>
      </div>

    </div>
  );
};

export default LandingPage;