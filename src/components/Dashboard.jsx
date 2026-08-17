import React, { useState } from 'react';

export default function Dashboard({ designs, onCreate, onOpen, onDelete, onBackToHome, theme, toggleTheme }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // holds design object if confirmation is open
  
  // Create Form State
  const [formName, setFormName] = useState('');
  const [formWidth, setFormWidth] = useState(800);
  const [formHeight, setFormHeight] = useState(600);
  const [formBg, setFormBg] = useState('#ffffff');
  
  const submitCreate = (e) => {
    e.preventDefault();
    onCreate(formName, formWidth, formHeight, formBg);
    // Reset form
    setFormName('');
    setFormWidth(800);
    setFormHeight(600);
    setFormBg('#ffffff');
    setShowCreateModal(false);
  };

  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Recently';
    }
  };

  return (
    <div className="min-h-100 d-flex flex-column" style={{ backgroundColor: 'var(--bg-app)' }}>
      {/* Header */}
      <header className="app-header d-flex align-items-center px-4 justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-link text-decoration-none text-reset p-0" onClick={onBackToHome}>
            <div className="d-flex align-items-center gap-2">
              <div className="bg-primary rounded p-2 d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                <i className="bi bi-palette-fill text-white fs-5"></i>
              </div>
              <span className="fw-bold fs-5 tracking-tight font-display d-none d-sm-inline">CoDesign</span>
            </div>
          </button>
          <span className="text-muted d-none d-md-inline">|</span>
          <span className="text-muted d-none d-md-inline small">Management Console</span>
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
          <button className="btn btn-primary-custom" onClick={() => setShowCreateModal(true)}>
            <i className="bi bi-plus-lg me-1"></i> New Canvas
          </button>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="flex-grow-1 container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
          <div>
            <h1 className="fw-bold text-main mb-1 font-display">Your Designs</h1>
            <p className="text-muted mb-0">Open or manage your local vector and typography projects.</p>
          </div>
          
          <div className="bg-card border rounded-3 px-3 py-2 text-muted small d-flex align-items-center gap-2">
            <i className="bi bi-cloud-check-fill text-success"></i>
            <span>Local Database Synced ({designs.length} Project{designs.length !== 1 ? 's' : ''})</span>
          </div>
        </div>

        {/* Designs Grid */}
        {designs.length === 0 ? (
          /* High-quality Empty State */
          <div className="text-center py-5 my-5 border rounded-4 border-dashed p-5 bg-card" style={{ borderColor: 'var(--border-color)', borderStyle: 'dashed' }}>
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
              <i className="bi bi-folder-plus fs-1"></i>
            </div>
            <h3 className="fw-bold text-main font-display">No designs saved yet</h3>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px' }}>
              Create your very first responsive canvas sandbox. Add text shapes, styles, and image attachments without leaving your browser.
            </p>
            <button className="btn btn-primary-custom btn-lg px-4" onClick={() => setShowCreateModal(true)}>
              <i className="bi bi-plus-lg me-1"></i> Create First Design
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {designs.map((design) => (
              <div className="col-xl-3 col-lg-4 col-md-6" key={design.id}>
                <div className="design-card h-100 d-flex flex-column">
                  {/* Thumbnail / Background preview representation */}
                  <div className="design-thumbnail-placeholder" style={{ backgroundColor: 'var(--bg-canvas-board)' }}>
                    {/* Render a scaled-down canvas thumbnail */}
                    <div 
                      className="design-thumbnail-preview" 
                      style={{ 
                        width: `${design.width}px`, 
                        height: `${design.height}px`, 
                        backgroundColor: design.background,
                        borderRadius: '6px'
                      }}
                    >
                      {/* Simple elements rendered in preview */}
                      {design.elements.slice(0, 8).map((el) => {
                        if (el.type === 'text') {
                          return (
                            <div 
                              key={el.id} 
                              style={{ 
                                position: 'absolute', 
                                left: `${el.x}px`, 
                                top: `${el.y}px`, 
                                width: `${el.width}px`, 
                                height: `${el.height}px`,
                                color: el.color,
                                fontSize: `${el.fontSize}px`,
                                textAlign: el.align,
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                                fontWeight: 'bold'
                              }}
                            >
                              {el.text}
                            </div>
                          );
                        } else if (el.type === 'shape') {
                          const rad = el.shapeType === 'circle' ? '50%' : '0px';
                          return (
                            <div 
                              key={el.id} 
                              style={{ 
                                position: 'absolute', 
                                left: `${el.x}px`, 
                                top: `${el.y}px`, 
                                width: `${el.width}px`, 
                                height: `${el.height}px`,
                                backgroundColor: el.color,
                                borderRadius: rad,
                                border: el.shapeType === 'triangle' ? 'none' : ''
                              }}
                            />
                          );
                        } else if (el.type === 'image') {
                          return (
                            <div 
                              key={el.id} 
                              style={{ 
                                position: 'absolute', 
                                left: `${el.x}px`, 
                                top: `${el.y}px`, 
                                width: `${el.width}px`, 
                                height: `${el.height}px`,
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                border: '1px dashed #fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '40px',
                                color: '#fff'
                              }}
                            >
                              <i className="bi bi-image"></i>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                  
                  {/* Card Details */}
                  <div className="p-3 flex-grow-1 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="fw-semibold text-main text-truncate mb-1" title={design.name}>{design.name}</h5>
                      <div className="d-flex align-items-center gap-2 text-muted small mb-3">
                        <span><i className="bi bi-aspect-ratio me-1"></i>{design.width}x{design.height}px</span>
                        <span>•</span>
                        <span><i className="bi bi-layers me-1"></i>{design.elements.length} layer{design.elements.length !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-muted small mb-3 d-flex align-items-center justify-content-between">
                        <span>Updated {formatDate(design.updatedAt)}</span>
                        {design.collaborators && design.collaborators.length > 0 && (
                          <div className="avatar-stack">
                            {design.collaborators.slice(0, 3).map((collab) => (
                              <div 
                                key={collab.id} 
                                className="avatar-bubble" 
                                style={{ backgroundColor: collab.color }}
                                title={collab.name}
                              >
                                {collab.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                              </div>
                            ))}
                            {design.collaborators.length > 3 && (
                              <div className="avatar-bubble bg-secondary" title={`${design.collaborators.length - 3} more`}>
                                +{design.collaborators.length - 3}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className="d-flex gap-2">
                        <button className="btn btn-primary-custom flex-grow-1 py-2" onClick={() => onOpen(design)}>
                          <i className="bi bi-pencil-square me-1"></i> Edit
                        </button>
                        <button 
                          className="btn btn-outline-danger px-3 py-2" 
                          onClick={() => setDeleteTarget(design)}
                          title="Delete design"
                          aria-label="Delete design"
                        >
                          <i className="bi bi-trash3-fill"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* CUSTOM REACT MODAL: Create New Design */}
      {showCreateModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--border-color)' }}>
              <h5 className="mb-0 fw-bold font-display text-main">Create New Design</h5>
              <button className="btn-close btn-close-white" style={{ filter: theme === 'light' ? 'none' : 'invert(1)' }} onClick={() => setShowCreateModal(false)}></button>
            </div>
            
            <form onSubmit={submitCreate}>
              <div className="p-4 d-flex flex-column gap-3">
                {/* Design Name */}
                <div>
                  <label htmlFor="name-input" className="form-label text-muted small fw-medium">Project Name</label>
                  <input 
                    type="text" 
                    id="name-input"
                    className="form-control form-control-custom w-100" 
                    placeholder="e.g. Marketing Flyer" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                    maxLength={50}
                  />
                </div>
                
                {/* Width & Height */}
                <div className="row">
                  <div className="col-6">
                    <label htmlFor="width-input" className="form-label text-muted small fw-medium">Width (px)</label>
                    <input 
                      type="number" 
                      id="width-input"
                      className="form-control form-control-custom" 
                      min="200" 
                      max="2000" 
                      value={formWidth}
                      onChange={(e) => setFormWidth(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label htmlFor="height-input" className="form-label text-muted small fw-medium">Height (px)</label>
                    <input 
                      type="number" 
                      id="height-input"
                      className="form-control form-control-custom" 
                      min="200" 
                      max="2000" 
                      value={formHeight}
                      onChange={(e) => setFormHeight(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                {/* Background color */}
                <div>
                  <label htmlFor="bg-input" className="form-label text-muted small fw-medium d-block">Canvas Background</label>
                  <div className="d-flex gap-2 align-items-center">
                    <input 
                      type="color" 
                      id="bg-input"
                      className="form-control-color border-0 p-0 bg-transparent" 
                      style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                      value={formBg}
                      onChange={(e) => setFormBg(e.target.value)}
                    />
                    <input 
                      type="text" 
                      className="form-control form-control-custom flex-grow-1" 
                      value={formBg}
                      onChange={(e) => setFormBg(e.target.value)}
                      maxLength={7}
                      placeholder="#ffffff"
                    />
                  </div>
                </div>
              </div>
              
              <div className="px-4 py-3 border-top d-flex justify-content-end gap-2" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-sidebar)' }}>
                <button type="button" className="btn btn-secondary-custom" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary-custom">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOM REACT MODAL: Delete Confirmation */}
      {deleteTarget && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--border-color)' }}>
              <h5 className="mb-0 fw-bold font-display text-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>Delete Design?</h5>
              <button className="btn-close btn-close-white" style={{ filter: theme === 'light' ? 'none' : 'invert(1)' }} onClick={() => setDeleteTarget(null)}></button>
            </div>
            
            <div className="p-4">
              <p className="text-main mb-2">Are you sure you want to delete <strong>"{deleteTarget.name}"</strong>?</p>
              <p className="text-muted small mb-0">This action is permanent and cannot be undone from local storage storage. All canvas elements and layers will be cleared.</p>
            </div>
            
            <div className="px-4 py-3 border-top d-flex justify-content-end gap-2" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-sidebar)' }}>
              <button className="btn btn-secondary-custom" onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button 
                className="btn btn-danger px-4" 
                onClick={() => {
                  onDelete(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
