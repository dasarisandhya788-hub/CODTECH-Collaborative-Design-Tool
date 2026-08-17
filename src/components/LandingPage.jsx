import React from 'react';

export default function LandingPage({ onStart, theme, toggleTheme }) {
  return (
    <div className="min-h-100 d-flex flex-column hero-gradient">
      {/* Header */}
      <header className="app-header d-flex align-items-center px-4 justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-primary rounded p-2 d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
            <i className="bi bi-palette-fill text-white fs-5"></i>
          </div>
          <span className="fw-bold fs-5 tracking-tight font-display">CoDesign</span>
          <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle">v1.0 MVP</span>
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <button 
            className="btn btn-link text-decoration-none text-reset p-2" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <i className="bi bi-sun-fill text-warning fs-5"></i>
            ) : (
              <i className="bi bi-moon-fill text-secondary fs-5"></i>
            )}
          </button>
          <button className="btn btn-primary-custom" onClick={onStart}>
            Dashboard <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-grow-1 d-flex flex-column justify-content-center py-5">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 text-center text-lg-start">
              <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill fw-semibold mb-3">
                <i className="bi bi-stars me-1"></i> Interactive Web Sandbox
              </span>
              <h1 className="display-4 fw-extrabold text-main mb-3 font-display" style={{ lineHeight: 1.2 }}>
                Collaborative <br className="d-none d-lg-inline" />
                <span className="text-primary">Design Workspace</span> <br />
                Right in Your Browser.
              </h1>
              <p className="lead text-muted mb-4 fs-5" style={{ fontWeight: '400' }}>
                Design beautiful posters, wireframes, and graphics using shapes, text, colors, and image uploads. Fully offline-capable, instantly exportable, and backed by a local collaboration simulation feed.
              </p>
              
              <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                <button className="btn btn-primary-custom btn-lg px-4 py-3" onClick={onStart}>
                  Start Designing Now <i className="bi bi-chevron-right ms-1"></i>
                </button>
                <a href="#features" className="btn btn-secondary-custom btn-lg px-4 py-3">
                  Explore Features
                </a>
              </div>
              
              <div className="mt-4 pt-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-4 text-muted">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-shield-check text-success fs-4"></i>
                  <span>No Registration</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-cloud-slash text-success fs-4"></i>
                  <span>Offline Local Storage</span>
                </div>
              </div>
            </div>
            
            {/* Hero Visual Mockup */}
            <div className="col-lg-6">
              <div className="position-relative p-2" style={{ 
                background: 'rgba(99, 102, 241, 0.05)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '24px' 
              }}>
                <div className="bg-dark rounded-4 shadow-xl overflow-hidden border border-secondary border-opacity-25" style={{ aspectRatio: '16/10' }}>
                  {/* Mock toolbar header */}
                  <div className="bg-black bg-opacity-40 px-3 py-2 border-bottom border-secondary border-opacity-10 d-flex align-items-center justify-content-between">
                    <div className="d-flex gap-1.5">
                      <span className="d-inline-block rounded-circle bg-danger" style={{ width: '8px', height: '8px' }}></span>
                      <span className="d-inline-block rounded-circle bg-warning ms-1" style={{ width: '8px', height: '8px' }}></span>
                      <span className="d-inline-block rounded-circle bg-success ms-1" style={{ width: '8px', height: '8px' }}></span>
                    </div>
                    <span className="text-secondary" style={{ fontSize: '10px' }}>co-design-canvas.workspace</span>
                    <span className="text-success" style={{ fontSize: '10px' }}><i className="bi bi-circle-fill me-1" style={{ fontSize: '6px' }}></i> simulated sync</span>
                  </div>
                  {/* Canvas Layout Preview */}
                  <div className="d-flex h-100 position-relative" style={{ backgroundColor: '#111' }}>
                    <div className="flex-grow-1 d-flex align-items-center justify-content-center" style={{ 
                      backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
                      backgroundSize: '15px 15px'
                    }}>
                      <div className="shadow-lg text-center p-4 d-flex flex-column align-items-center justify-content-center" style={{
                        width: '320px',
                        height: '200px',
                        background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)',
                        borderRadius: '12px',
                        color: '#fff'
                      }}>
                        <h4 className="fw-bold mb-1" style={{ fontSize: '20px' }}>Creative Space</h4>
                        <p className="small text-white-50">Drag, Drop & Customize</p>
                        <div className="d-flex gap-1 mt-2">
                          <span className="badge bg-white text-dark rounded-pill" style={{ fontSize: '10px' }}>Text Element</span>
                          <span className="badge bg-warning text-dark rounded-pill" style={{ fontSize: '10px' }}>Vector Shape</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Section */}
      <section id="features" className="py-5 border-top" style={{ borderColor: 'var(--border-color)' }}>
        <div className="container py-4">
          <div className="text-center max-w-xl mx-auto mb-5">
            <h2 className="display-6 fw-bold text-main font-display">Complete Graphic Tools Sandbox</h2>
            <p className="text-muted">A standard stack of high-fidelity customization widgets operating entirely inside your browser sandbox.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="landing-card p-4 h-100">
                <div className="text-primary fs-3 mb-3">
                  <i className="bi bi-bounding-box-circles"></i>
                </div>
                <h4 className="fw-semibold text-main">Interactive Canvas</h4>
                <p className="text-muted mb-0">Create elements such as shapes (rectangles, circles, triangles) or texts. Drag and reposition them smoothly across your canvas.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="landing-card p-4 h-100">
                <div className="text-primary fs-3 mb-3">
                  <i className="bi bi-people-fill"></i>
                </div>
                <h4 className="fw-semibold text-main">Collaborator Simulator</h4>
                <p className="text-muted mb-0">Manage simulated team members in a side panel. Watch a mocked live feed update in real time as they perform canvas actions.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="landing-card p-4 h-100">
                <div className="text-primary fs-3 mb-3">
                  <i className="bi bi-arrow-down-circle-fill"></i>
                </div>
                <h4 className="fw-semibold text-main">Instant PNG Export</h4>
                <p className="text-muted mb-0">Export and download your designs locally in PNG format using custom Canvas rendering. Your styles, alignments, and images remain intact.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Internship info */}
      <footer className="py-4 border-top mt-auto" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-sidebar)' }}>
        <div className="container">
          <div className="row justify-content-between align-items-center gy-3 text-center text-md-start">
            <div className="col-md-6">
              <span className="text-muted small">
                © {new Date().getFullYear()} CoDesign. Created for Full Stack Web Development Internship.
              </span>
            </div>
            <div className="col-md-6 text-md-end text-muted small">
              <div className="d-flex flex-wrap justify-content-center justify-content-md-end gap-3">
                <span><strong>Intern:</strong> Dasari Sandhya (ID: CT-5694)</span>
                <span>•</span>
                <span><strong>Duration:</strong> 4 Weeks Project</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
