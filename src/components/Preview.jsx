import React from 'react';

export default function Preview({ design, onClose }) {
  return (
    <div className="d-flex flex-column min-h-100" style={{ backgroundColor: 'var(--bg-canvas-board)' }}>
      {/* Header bar */}
      <header className="app-header d-flex align-items-center px-4 justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-success-subtle text-success border border-success-subtle px-2.5 py-1.5 rounded fw-semibold">
            <i className="bi bi-play-circle-fill me-1"></i> Preview Mode
          </span>
          <span className="fw-bold text-main fs-5 font-display text-truncate ms-2" style={{ maxWidth: '250px' }}>
            {design.name}
          </span>
        </div>
        
        <div>
          <button className="btn btn-primary-custom" onClick={onClose}>
            <i className="bi bi-arrow-left-short fs-5 lh-1 align-middle"></i> Back to Editor
          </button>
        </div>
      </header>

      {/* Preview Board Container */}
      <main className="flex-grow-1 d-flex align-items-center justify-content-center p-5 overflow-auto">
        <div 
          className="position-relative shadow-2xl border" 
          style={{
            width: `${design.width}px`,
            height: `${design.height}px`,
            backgroundColor: design.background,
            borderColor: 'var(--border-color)',
            borderRadius: '4px',
            overflow: 'hidden'
          }}
        >
          {design.elements.map((el) => {
            let elementStyle = {
              position: 'absolute',
              left: `${el.x}px`,
              top: `${el.y}px`,
              width: `${el.width}px`,
              height: `${el.height}px`,
              pointerEvents: 'none' // Disable all interaction in preview
            };

            return (
              <div key={el.id} style={elementStyle}>
                
                {/* Shape element */}
                {el.type === 'shape' && (
                  <div className="w-100 h-100">
                    {el.shapeType === 'rect' && (
                      <div className="w-100 h-100" style={{ backgroundColor: el.color }} />
                    )}
                    {el.shapeType === 'circle' && (
                      <div className="w-100 h-100 rounded-circle" style={{ backgroundColor: el.color }} />
                    )}
                    {el.shapeType === 'triangle' && (
                      <svg className="w-100 h-100" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polygon points="50,0 100,100 0,100" fill={el.color} />
                      </svg>
                    )}
                  </div>
                )}

                {/* Text element */}
                {el.type === 'text' && (
                  <div 
                    className="w-100 h-100 overflow-hidden" 
                    style={{
                      color: el.color,
                      fontSize: `${el.fontSize}px`,
                      textAlign: el.align || 'left',
                      fontWeight: 'bold',
                      lineHeight: 1.25,
                      wordWrap: 'break-word',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {el.text}
                  </div>
                )}

                {/* Image element */}
                {el.type === 'image' && (
                  <img 
                    src={el.src} 
                    className="w-100 h-100 object-fit-contain" 
                    alt="Canvas Preview Layer" 
                    draggable="false"
                  />
                )}

              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
