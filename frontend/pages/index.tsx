import { FC, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/AuthContext'

/**
 * TaskFlow Intelligence Platform - Home Page
 * Modern design inspired by home-land.PNG
 */
const Home: FC = () => {
  const router = useRouter()
  const { isAuthenticated, loading } = useAuth()

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, loading, router])

  return (
    <>
      <Head>
        <title>TaskFlow - Intelligence Platform</title>
        <meta name="description" content="The only project management platform designed for the Agent Era" />
        <link rel="icon" href="/favicon.ico" />
        <style>{`
          /* Color Palette from home-land.PNG */
          body {
            background: linear-gradient(135deg, #fef5f6 0%, #f0f4ff 50%, #fef5f6 100%);
            min-height: 100vh;
          }

          .hero-gradient {
            background: radial-gradient(ellipse at top right, rgba(255, 182, 193, 0.3), transparent 50%),
                        radial-gradient(ellipse at bottom left, rgba(230, 230, 250, 0.3), transparent 50%);
          }

          .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.8);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          }

          .floating-card {
            animation: float 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }

          .gradient-text {
            background: linear-gradient(135deg, #1a2238 0%, #0066ff 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}</style>
      </Head>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fef5f6 0%, #f0f4ff 50%, #fef5f6 100%)',
        position: 'relative',
        overflow: 'hidden'
      }} className="hero-gradient">

        {/* Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.5rem 3rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }} className="animate-fadeInDown">
          <div style={{
            fontSize: '1.75rem',
            fontWeight: 'bold',
            color: '#1a2238',
            letterSpacing: '-0.02em'
          }}>
            TaskFlow
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem'
          }}>
            <Link href="/" style={{ color: '#1a2238', textDecoration: 'none', fontWeight: 500, transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#1a2238'}
            >
              Home
            </Link>
            <Link href="#features" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: 500, transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
            >
              How it works
            </Link>
            <Link href="#contact" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: 500, transition: 'color 0.3s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
            >
              Contacts
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link href="/login">
              <button style={{
                padding: '0.625rem 1.5rem',
                backgroundColor: 'transparent',
                color: '#0066ff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 102, 255, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              className="hover-lift"
              >
                Login
              </button>
            </Link>
            <Link href="/signup">
              <button style={{
                padding: '0.625rem 1.75rem',
                background: 'linear-gradient(135deg, #60d5f2 0%, #0066ff 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0, 102, 255, 0.3)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 102, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 102, 255, 0.3)';
              }}
              >
                Try Free
              </button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '4rem 3rem',
          alignItems: 'center',
          minHeight: 'calc(100vh - 100px)'
        }}>
          {/* Left Side - Content */}
          <div style={{ paddingRight: '2rem' }} className="animate-fadeInLeft">
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 'bold',
              color: '#1a2238',
              lineHeight: 1.2,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em'
            }}>
              Manage your<br />
              <span style={{
                background: 'linear-gradient(135deg, #ff6b9d 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                plans now
              </span>
            </h1>

            <p style={{
              fontSize: '1.125rem',
              color: '#6b7280',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
              maxWidth: '500px'
            }}>
              Plan with TaskFlow. Execute with Agents. Audit everything.
              Modern design and simplicity of solutions is the best combination.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="email"
                placeholder="Enter your email address"
                style={{
                  flex: 1,
                  padding: '1rem 1.5rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s',
                  backgroundColor: 'white'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#0066ff'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              />
            </div>

            <Link href="/signup">
              <button style={{
                width: '100%',
                maxWidth: '350px',
                padding: '1rem 2rem',
                background: '#0066ff',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.125rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(0, 102, 255, 0.35)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 102, 255, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 102, 255, 0.35)';
              }}
              className="animate-scaleIn hover-lift"
              >
                Get Started
              </button>
            </Link>
          </div>

          {/* Right Side - Floating Cards Visualization */}
          <div style={{
            position: 'relative',
            height: '600px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }} className="animate-fadeInRight">
            {/* Center Background Circle */}
            <div style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 182, 193, 0.2) 0%, rgba(230, 230, 250, 0.2) 100%)',
              filter: 'blur(40px)',
              zIndex: 0
            }}></div>

            {/* Tasks Card - Top Left */}
            <div style={{
              position: 'absolute',
              top: '10%',
              left: '5%',
              width: '180px',
              padding: '1.25rem',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              zIndex: 2
            }} className="glass-card floating-card animate-scaleIn">
              <div style={{
                fontSize: '0.75rem',
                color: '#9ca3af',
                marginBottom: '0.5rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                UPCOMING TASKS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  backgroundColor: '#FFB84D',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  Design Review
                </div>
                <div style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  backgroundColor: '#ff6b9d',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  Team Meeting
                </div>
                <div style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  Code Deploy
                </div>
              </div>
            </div>

            {/* Weather/Status Card - Top Right */}
            <div style={{
              position: 'absolute',
              top: '5%',
              right: '10%',
              width: '120px',
              height: '120px',
              padding: '1.25rem',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #60d5f2 0%, #3b82f6 100%)',
              boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              zIndex: 2
            }} className="floating-card animate-scaleIn animate-delay-200">
              <div style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>☀️</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>72°</div>
            </div>

            {/* Analytics Chart Card - Bottom Left */}
            <div style={{
              position: 'absolute',
              bottom: '15%',
              left: '0',
              width: '200px',
              padding: '1.25rem',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #ffb6c1 0%, #ff6b9d 100%)',
              boxShadow: '0 8px 32px rgba(255, 107, 157, 0.3)',
              zIndex: 2
            }} className="glass-card floating-card animate-scaleIn animate-delay-300">
              <div style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '0.5rem',
                height: '80px'
              }}>
                {[40, 65, 45, 80, 55].map((height, i) => (
                  <div key={i} style={{
                    flex: 1,
                    height: `${height}%`,
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: '6px 6px 0 0'
                  }}></div>
                ))}
              </div>
            </div>

            {/* Calendar Card - Bottom Right */}
            <div style={{
              position: 'absolute',
              bottom: '5%',
              right: '5%',
              width: '240px',
              padding: '1.5rem',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              zIndex: 2
            }} className="glass-card floating-card animate-scaleIn animate-delay-400">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1a2238' }}>May 2025</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    fontSize: '0.75rem'
                  }}>‹</button>
                  <button style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    fontSize: '0.75rem'
                  }}>›</button>
                </div>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '0.25rem',
                fontSize: '0.75rem'
              }}>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                  <div key={i} style={{ textAlign: 'center', color: '#9ca3af', fontWeight: 600 }}>{day}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <div key={day} style={{
                    textAlign: 'center',
                    padding: '0.375rem',
                    borderRadius: '6px',
                    backgroundColor: [8, 15, 22].includes(day) ? '#ffb6c1' : 'transparent',
                    color: [8, 15, 22].includes(day) ? 'white' : '#1a2238',
                    fontWeight: [8, 15, 22].includes(day) ? 600 : 400,
                    cursor: 'pointer'
                  }}>
                    {day}
                  </div>
                ))}
              </div>
            </div>

            {/* Project Card - Center */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '160px',
              padding: '1.25rem',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
              boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)',
              color: 'white',
              zIndex: 1
            }} className="glass-card floating-card animate-scaleIn animate-delay-100">
              <div style={{
                fontSize: '0.75rem',
                opacity: 0.9,
                marginBottom: '0.5rem',
                fontWeight: 600
              }}>
                Active Projects
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>24</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>
                +12% this week
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
