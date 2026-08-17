import React, { useState, useEffect, useRef } from 'react';

export default function Editor({ design, onSave, onClose, onPreview, theme, toggleTheme, showToast }) {
  // Primary Editor States
  const [designName, setDesignName] = useState(design.name);
  const [canvasWidth, setCanvasWidth] = useState(design.width);
  const [canvasHeight, setCanvasHeight] = useState(design.height);
  const [canvasBg, setCanvasBg] = useState(design.background);
  const [elements, setElements] = useState(design.elements || []);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [editingElementId, setEditingElementId] = useState(null);

  // Undo / Redo stacks
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  // Collaborator simulator states
  const [collaborators, setCollaborators] = useState(design.collaborators || []);
  const [activityLog, setActivityLog] = useState([
    { id: 'act-0', time: new Date().toLocaleTimeString(), text: 'Workspace session initialized.' }
  ]);
  const [newCollabName, setNewCollabName] = useState('');

  // Refs
  const workspaceRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-sync activeDesign properties from props
  useEffect(() => {
    setDesignName(design.name);
    setCanvasWidth(design.width);
    setCanvasHeight(design.height);
    setCanvasBg(design.background);
    setElements(design.elements || []);
    setCollaborators(design.collaborators || []);
    setPast([]);
    setFuture([]);
  }, [design]);

  // Simulated Collaborator Action Feed
  useEffect(() => {
    const sampleActions = [
      'adjusted an element layout',
      'edited typography properties',
      'aligned layer nodes',
      'changed canvas layout values',
      'added a vector shape node',
      'viewed canvas draft copy',
      'duplicated canvas layer'
    ];

    const interval = setInterval(() => {
      if (collaborators.length <= 1) return; // Only trigger if others are online

      // Pick a random collaborator who is not the user (id: 'collab-1')
      const activeCollabs = collaborators.filter(c => c.id !== 'collab-1');
      if (activeCollabs.length === 0) return;

      const randomCollab = activeCollabs[Math.floor(Math.random() * activeCollabs.length)];
      const randomAction = sampleActions[Math.floor(Math.random() * sampleActions.length)];
      
      const newActivity = {
        id: `act-${Date.now()}`,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        text: `${randomCollab.name} ${randomAction}.`
      };

      setActivityLog(prev => [newActivity, ...prev.slice(0, 15)]);
    }, 14000); // trigger every 14 seconds

    return () => clearInterval(interval);
  }, [collaborators]);

  // Helpers to push updates to history
  const updateElementsAndHistory = (newElements) => {
    setPast(prev => [...prev, elements]);
    setFuture([]);
    setElements(newElements);
  };

  const undo = () => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    
    setFuture(prev => [elements, ...prev]);
    setPast(newPast);
    setElements(previous);
    setSelectedElementId(null);
    showToast('Undo performed');
  };

  const redo = () => {
    if (future.length === 0) return;
    const next = future[0];
    const newFuture = future.slice(1);
    
    setPast(prev => [...prev, elements]);
    setFuture(newFuture);
    setElements(next);
    setSelectedElementId(null);
    showToast('Redo performed');
  };

  // Keyboard Shortcuts (Delete, Undo, Redo, Duplicate)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Check if user is typing in an input/textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedElementId) {
          handleDeleteElement(selectedElementId);
        }
      } else if (e.key === 'd' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (selectedElementId) {
          handleDuplicateElement(selectedElementId);
        }
      } else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      } else if (e.key === 'y' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElementId, elements, past, future]);

  // Design Properties Setters with validations
  const updateCanvasWidth = (w) => {
    const val = parseInt(w);
    if (!isNaN(val) && val >= 200 && val <= 2000) {
      setCanvasWidth(val);
    }
  };

  const updateCanvasHeight = (h) => {
    const val = parseInt(h);
    if (!isNaN(val) && val >= 200 && val <= 2000) {
      setCanvasHeight(val);
    }
  };

  const handleCanvasDoubleClick = (e) => {
    if (e.target !== e.currentTarget) return; // Only trigger if double-clicking canvas background
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = Math.round(e.clientX - rect.left);
    const clickY = Math.round(e.clientY - rect.top);
    
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'text',
      x: Math.max(0, Math.min(canvasWidth - 200, clickX - 100)),
      y: Math.max(0, Math.min(canvasHeight - 40, clickY - 15)),
      width: 200,
      height: 50,
      color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      text: 'New Text',
      fontSize: 20,
      align: 'center'
    };
    
    updateElementsAndHistory([...elements, newEl]);
    setSelectedElementId(newEl.id);
    setEditingElementId(newEl.id);
    showToast('Double-clicked to add text');
  };

  // CRUD for Elements
  const handleAddText = () => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'text',
      x: Math.floor(canvasWidth / 2) - 100,
      y: Math.floor(canvasHeight / 2) - 25,
      width: 200,
      height: 50,
      color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      text: 'Double click to edit text',
      fontSize: 20,
      align: 'center'
    };
    updateElementsAndHistory([...elements, newEl]);
    setSelectedElementId(newEl.id);
    showToast('Added Text element');
  };

  const handleAddShape = (shapeType) => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'shape',
      shapeType: shapeType, // 'rect', 'circle', 'triangle'
      x: Math.floor(canvasWidth / 2) - 50,
      y: Math.floor(canvasHeight / 2) - 50,
      width: 100,
      height: 100,
      color: shapeType === 'rect' ? '#6366f1' : shapeType === 'circle' ? '#10b981' : '#f59e0b'
    };
    updateElementsAndHistory([...elements, newEl]);
    setSelectedElementId(newEl.id);
    showToast(`Added ${shapeType.toUpperCase()} shape`);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'danger');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // compute size fitting inside canvas
        let w = img.width;
        let h = img.height;
        const maxDim = 250;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.floor((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.floor((w * maxDim) / h);
            h = maxDim;
          }
        }

        const newEl = {
          id: `el-${Date.now()}`,
          type: 'image',
          x: Math.floor(canvasWidth / 2) - Math.floor(w / 2),
          y: Math.floor(canvasHeight / 2) - Math.floor(h / 2),
          width: w,
          height: h,
          src: event.target.result // base64 representation
        };

        updateElementsAndHistory([...elements, newEl]);
        setSelectedElementId(newEl.id);
        showToast('Uploaded local image element');
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
    // Reset file input value
    e.target.value = null;
  };

  const handleDeleteElement = (id) => {
    updateElementsAndHistory(elements.filter(el => el.id !== id));
    if (selectedElementId === id) {
      setSelectedElementId(null);
    }
    showToast('Deleted element');
  };

  const handleDuplicateElement = (id) => {
    const target = elements.find(el => el.id === id);
    if (!target) return;

    const duplicate = {
      ...target,
      id: `el-${Date.now()}`,
      x: Math.min(canvasWidth - target.width, target.x + 20),
      y: Math.min(canvasHeight - target.height, target.y + 20)
    };

    updateElementsAndHistory([...elements, duplicate]);
    setSelectedElementId(duplicate.id);
    showToast('Duplicated element');
  };

  const handleClearCanvas = () => {
    if (window.confirm('Clear all design elements from this canvas?')) {
      updateElementsAndHistory([]);
      setSelectedElementId(null);
      showToast('Canvas cleared');
    }
  };

  // Drag and Drop (Position moving)
  const handleElementMouseDown = (e, element) => {
    e.stopPropagation();
    setSelectedElementId(element.id);

    const startX = element.x;
    const startY = element.y;
    const startMouseX = e.clientX;
    const startMouseY = e.clientY;
    let hasMoved = false;

    const handleMouseMove = (moveEvent) => {
      hasMoved = true;
      const dx = moveEvent.clientX - startMouseX;
      const dy = moveEvent.clientY - startMouseY;

      // Update position live without adding to history (to avoid cluttering history)
      setElements(prev => prev.map(el => {
        if (el.id === element.id) {
          return {
            ...el,
            x: startX + dx,
            y: startY + dy
          };
        }
        return el;
      }));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);

      if (hasMoved) {
        // Record drag changes onto the actual history state
        const prevElements = elements.map(el => {
          if (el.id === element.id) {
            return { ...el, x: startX, y: startY };
          }
          return el;
        });
        setPast(prev => [...prev, prevElements]);
        setFuture([]);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Bottom-Right Corner Resize Drag Handler
  const handleResizeMouseDown = (e, element) => {
    e.stopPropagation();
    e.preventDefault();

    const startWidth = element.width;
    const startHeight = element.height;
    const startMouseX = e.clientX;
    const startMouseY = e.clientY;
    let hasMoved = false;

    const handleMouseMove = (moveEvent) => {
      hasMoved = true;
      const dx = moveEvent.clientX - startMouseX;
      const dy = moveEvent.clientY - startMouseY;

      setElements(prev => prev.map(el => {
        if (el.id === element.id) {
          return {
            ...el,
            width: Math.max(20, startWidth + dx),
            height: Math.max(20, startHeight + dy)
          };
        }
        return el;
      }));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);

      if (hasMoved) {
        const prevElements = elements.map(el => {
          if (el.id === element.id) {
            return { ...el, width: startWidth, height: startHeight };
          }
          return el;
        });
        setPast(prev => [...prev, prevElements]);
        setFuture([]);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Properties Update handler (generic updates)
  const handlePropChange = (id, propName, value) => {
    const prevElements = [...elements];
    const newElements = elements.map(el => {
      if (el.id === id) {
        return { ...el, [propName]: value };
      }
      return el;
    });

    setPast(prev => [...prev, prevElements]);
    setFuture([]);
    setElements(newElements);
  };

  // Collaborators simulation modifiers
  const handleAddCollaborator = (e) => {
    e.preventDefault();
    if (!newCollabName.trim()) return;

    // Check if name is already added
    if (collaborators.some(c => c.name.toLowerCase() === newCollabName.trim().toLowerCase())) {
      showToast('Collaborator already exists', 'danger');
      return;
    }

    const colors = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newCollab = {
      id: `collab-${Date.now()}`,
      name: newCollabName.trim(),
      color: randomColor
    };

    const updatedCollabs = [...collaborators, newCollab];
    setCollaborators(updatedCollabs);
    setNewCollabName('');
    showToast(`Added simulated collaborator: "${newCollab.name}"`);

    // Append join log
    setActivityLog(prev => [{
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString(),
      text: `${newCollab.name} joined the canvas.`
    }, ...prev]);
  };

  const handleRemoveCollaborator = (id) => {
    if (id === 'collab-1') {
      showToast("You cannot remove yourself from the workspace!", 'danger');
      return;
    }
    const target = collaborators.find(c => c.id === id);
    const updatedCollabs = collaborators.filter(c => c.id !== id);
    setCollaborators(updatedCollabs);
    showToast(`Removed collaborator: "${target ? target.name : 'User'}"`);

    setActivityLog(prev => [{
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString(),
      text: `${target ? target.name : 'Simulated user'} disconnected.`
    }, ...prev]);
  };

  // Save the full state to App.jsx parent handler
  const triggerSave = () => {
    if (!designName.trim()) {
      showToast('Please specify a project name before saving.', 'danger');
      return;
    }

    const payload = {
      ...design,
      name: designName.trim(),
      width: canvasWidth,
      height: canvasHeight,
      background: canvasBg,
      elements: elements,
      collaborators: collaborators
    };
    onSave(payload);
  };

  // Export Design as PNG via native canvas drawing
  const triggerExportPNG = async () => {
    try {
      showToast('Rendering canvas output...');
      
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = canvasWidth;
      exportCanvas.height = canvasHeight;
      const ctx = exportCanvas.getContext('2d');

      // 1. Draw Background
      ctx.fillStyle = canvasBg;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Helper to load image asynchronously inside sequential loop
      const loadImageElement = (src) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null); // Resolve with null on error to skip rather than crash
          img.src = src;
        });
      };

      // 2. Draw Elements sequentially
      for (const el of elements) {
        if (el.type === 'shape') {
          ctx.fillStyle = el.color;
          if (el.shapeType === 'rect') {
            ctx.fillRect(el.x, el.y, el.width, el.height);
          } else if (el.shapeType === 'circle') {
            ctx.beginPath();
            ctx.arc(el.x + el.width / 2, el.y + el.height / 2, Math.min(el.width, el.height) / 2, 0, 2 * Math.PI);
            ctx.fill();
          } else if (el.shapeType === 'triangle') {
            ctx.beginPath();
            ctx.moveTo(el.x + el.width / 2, el.y);
            ctx.lineTo(el.x + el.width, el.y + el.height);
            ctx.lineTo(el.x, el.y + el.height);
            ctx.closePath();
            ctx.fill();
          }
        } 
        else if (el.type === 'text') {
          ctx.fillStyle = el.color;
          ctx.font = `bold ${el.fontSize}px 'Inter', sans-serif`;
          ctx.textBaseline = 'top';
          ctx.textAlign = el.align || 'left';

          let renderX = el.x;
          if (el.align === 'center') {
            renderX = el.x + el.width / 2;
          } else if (el.align === 'right') {
            renderX = el.x + el.width;
          }

          // Text Wrap Calculator
          const words = el.text.split(' ');
          const lines = [];
          let currentLine = '';

          for (let n = 0; n < words.length; n++) {
            const testLine = currentLine ? currentLine + ' ' + words[n] : words[n];
            const metrics = ctx.measureText(testLine);
            if (metrics.width > el.width && n > 0) {
              lines.push(currentLine);
              currentLine = words[n];
            } else {
              currentLine = testLine;
            }
          }
          if (currentLine) {
            lines.push(currentLine);
          }

          const lineHeight = el.fontSize * 1.25;
          lines.forEach((line, index) => {
            ctx.fillText(line, renderX, el.y + (index * lineHeight));
          });
        } 
        else if (el.type === 'image') {
          if (el.src) {
            const img = await loadImageElement(el.src);
            if (img) {
              ctx.drawImage(img, el.x, el.y, el.width, el.height);
            }
          }
        }
      }

      // 3. Trigger immediate download
      const dataURL = exportCanvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = dataURL;
      downloadLink.download = `${designName.trim().replace(/\s+/g, '_')}_export.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      showToast('Downloaded PNG file successfully!');
    } catch (error) {
      console.error(error);
      showToast('Failed to export canvas png output.', 'danger');
    }
  };

  const selectedElement = elements.find(el => el.id === selectedElementId);

  return (
    <div className="flex-grow-1 d-flex flex-column" style={{ height: '100vh', overflow: 'hidden' }}>
      
      {/* Editor Menu Bar */}
      <header className="app-header d-flex align-items-center px-3 justify-content-between">
        
        {/* Navigation & Project Title */}
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-secondary-custom py-1.5 px-2.5" onClick={onClose} title="Go back to Dashboard">
            <i className="bi bi-chevron-left me-1"></i> Dashboard
          </button>
          <div className="d-flex align-items-center gap-2">
            <input 
              type="text" 
              className="form-control form-control-custom fw-semibold font-display py-1" 
              style={{ width: '200px', fontSize: '15px' }}
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              placeholder="Project Title"
              maxLength={50}
            />
          </div>
        </div>

        {/* Undo, Redo, Utilities Badges */}
        <div className="d-flex align-items-center gap-2">
          <button 
            className="btn btn-secondary-custom py-1.5 px-2.5" 
            onClick={undo} 
            disabled={past.length === 0}
            title="Undo Action (Ctrl+Z)"
          >
            <i className="bi bi-arrow-90deg-left"></i>
          </button>
          <button 
            className="btn btn-secondary-custom py-1.5 px-2.5" 
            onClick={redo} 
            disabled={future.length === 0}
            title="Redo Action (Ctrl+Y)"
          >
            <i className="bi bi-arrow-90deg-right"></i>
          </button>
          
          <div className="d-none d-lg-inline-flex gap-1.5 text-muted small ms-2 align-items-center bg-card border rounded px-2 py-1">
            <span className="history-badge">History</span>
            <span>{past.length} past / {future.length} fut</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="d-flex align-items-center gap-2">
          <button 
            className="btn btn-link text-decoration-none text-reset p-2" 
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <i className="bi bi-sun-fill text-warning fs-5"></i>
            ) : (
              <i className="bi bi-moon-fill text-secondary fs-5"></i>
            )}
          </button>

          <button className="btn btn-secondary-custom py-1.5 px-3" onClick={onPreview}>
            <i className="bi bi-eye-fill me-1"></i> Preview
          </button>
          
          <button className="btn btn-outline-success py-1.5 px-3" onClick={triggerExportPNG}>
            <i className="bi bi-download me-1"></i> Export PNG
          </button>

          <button className="btn btn-primary-custom py-1.5 px-3" onClick={triggerSave}>
            <i className="bi bi-cloud-arrow-up-fill me-1"></i> Save
          </button>
        </div>
      </header>

      {/* Editor Body Area */}
      <div className="editor-layout flex-grow-1">
        
        {/* Left Toolbar */}
        <aside className="toolbar-sidebar">
          <div className="text-muted small fw-bold uppercase tracking-wider mb-2">Layers Toolbar</div>
          
          <button className="btn btn-secondary-custom text-start py-2 d-flex align-items-center gap-2" onClick={handleAddText}>
            <i className="bi bi-fonts fs-5 text-primary"></i>
            <span className="sidebar-label">Add Text Node</span>
          </button>

          <button className="btn btn-secondary-custom text-start py-2 d-flex align-items-center gap-2" onClick={() => handleAddShape('rect')}>
            <i className="bi bi-square-fill fs-5 text-info"></i>
            <span className="sidebar-label">Add Rectangle</span>
          </button>

          <button className="btn btn-secondary-custom text-start py-2 d-flex align-items-center gap-2" onClick={() => handleAddShape('circle')}>
            <i className="bi bi-circle-fill fs-5 text-success"></i>
            <span className="sidebar-label">Add Circle</span>
          </button>

          <button className="btn btn-secondary-custom text-start py-2 d-flex align-items-center gap-2" onClick={() => handleAddShape('triangle')}>
            <i className="bi bi-triangle-fill fs-5 text-warning"></i>
            <span className="sidebar-label">Add Triangle</span>
          </button>

          {/* Local Image loader button */}
          <button 
            className="btn btn-secondary-custom text-start py-2 d-flex align-items-center gap-2" 
            onClick={() => fileInputRef.current.click()}
          >
            <i className="bi bi-image fs-5 text-danger"></i>
            <span className="sidebar-label">Attach Local Image</span>
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            accept="image/*" 
            onChange={handleImageUpload} 
          />

          <hr style={{ borderColor: 'var(--border-color)', margin: '15px 0' }} />

          <button className="btn btn-outline-danger text-start py-2 d-flex align-items-center gap-2" onClick={handleClearCanvas}>
            <i className="bi bi-trash3-fill fs-5"></i>
            <span className="sidebar-label">Clear Canvas</span>
          </button>
          
          <div className="mt-auto bg-card border rounded p-2 text-muted" style={{ fontSize: '10px' }}>
            <div><strong>Keyboard Shortcuts:</strong></div>
            <div>• <kbd>Del</kbd> / <kbd>Backspace</kbd> : Delete Layer</div>
            <div>• <kbd>Ctrl+D</kbd> : Duplicate Selected</div>
            <div>• <kbd>Ctrl+Z</kbd> : Undo change</div>
            <div>• <kbd>Ctrl+Y</kbd> : Redo change</div>
          </div>
        </aside>

        {/* Center Sandbox Canvas Area */}
        <main className="canvas-board flex-grow-1" onClick={() => { setSelectedElementId(null); setEditingElementId(null); }}>
          <div 
            ref={workspaceRef}
            className="workspace-canvas"
            onDoubleClick={handleCanvasDoubleClick}
            style={{
              width: `${canvasWidth}px`,
              height: `${canvasHeight}px`,
              backgroundColor: canvasBg,
              minWidth: `${canvasWidth}px`,
              minHeight: `${canvasHeight}px`
            }}
          >
            {elements.map((el) => {
              const isSelected = el.id === selectedElementId;
              
              let elementStyle = {
                left: `${el.x}px`,
                top: `${el.y}px`,
                width: `${el.width}px`,
                height: `${el.height}px`,
                zIndex: isSelected ? 100 : 1
              };

              return (
                <div
                  key={el.id}
                  className={`canvas-element ${isSelected ? 'selected' : ''}`}
                  style={elementStyle}
                  onMouseDown={(e) => handleElementMouseDown(e, el)}
                  title="Drag to move, click to configure"
                >
                  
                  {/* Custom shapes renderer */}
                  {el.type === 'shape' && (
                    <div className="w-100 h-100 position-relative">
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

                  {/* Text node renderer */}
                  {el.type === 'text' && (
                    el.id === editingElementId ? (
                      <textarea
                        className="w-100 h-100 bg-transparent border-0 text-main fw-bold"
                        style={{
                          color: el.color,
                          fontSize: `${el.fontSize}px`,
                          textAlign: el.align || 'left',
                          fontWeight: 'bold',
                          lineHeight: 1.25,
                          outline: 'none',
                          resize: 'none',
                          padding: 0,
                          margin: 0
                        }}
                        value={el.text}
                        onChange={(e) => handlePropChange(el.id, 'text', e.target.value)}
                        onBlur={() => setEditingElementId(null)}
                        autoFocus
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Escape') {
                            setEditingElementId(null);
                          }
                        }}
                      />
                    ) : (
                      <div 
                        className="w-100 h-100 overflow-hidden" 
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          setEditingElementId(el.id);
                        }}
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
                    )
                  )}

                  {/* Image attachment renderer */}
                  {el.type === 'image' && (
                    <img 
                      src={el.src} 
                      className="w-100 h-100 object-fit-contain" 
                      alt="Local Upload" 
                      draggable="false"
                    />
                  )}

                  {/* Resize handle (Rendered overlay on top-right bottom-right corner when selected) */}
                  {isSelected && (
                    <div 
                      className="resize-handle br" 
                      onMouseDown={(e) => handleResizeMouseDown(e, el)}
                      title="Drag to resize"
                    />
                  )}

                </div>
              );
            })}
          </div>
        </main>

        {/* Right Sidebar Panel: Canvas / Element properties and Collaborators */}
        <aside className="properties-sidebar">
          
          {/* Section: Properties */}
          <div>
            <div className="text-muted small fw-bold uppercase tracking-wider mb-3">
              {selectedElement ? 'Element Properties' : 'Canvas Properties'}
            </div>

            {selectedElement ? (
              // Selected Element Adjustments
              <div className="d-flex flex-column gap-3">
                {/* Element Type Indicator */}
                <div className="bg-card border rounded p-2 text-center text-primary fw-semibold small">
                  {selectedElement.type.toUpperCase()} LAYER
                  {selectedElement.shapeType && ` (${selectedElement.shapeType.toUpperCase()})`}
                </div>

                {/* X & Y position */}
                <div className="row">
                  <div className="col-6">
                    <label htmlFor="prop-x-input" className="form-label text-muted small mb-1">Pos X</label>
                    <input 
                      type="number" 
                      id="prop-x-input"
                      className="form-control form-control-custom form-control-sm"
                      value={selectedElement.x}
                      onChange={(e) => handlePropChange(selectedElement.id, 'x', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="col-6">
                    <label htmlFor="prop-y-input" className="form-label text-muted small mb-1">Pos Y</label>
                    <input 
                      type="number" 
                      id="prop-y-input"
                      className="form-control form-control-custom form-control-sm"
                      value={selectedElement.y}
                      onChange={(e) => handlePropChange(selectedElement.id, 'y', parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>

                {/* Width & Height size */}
                <div className="row">
                  <div className="col-6">
                    <label htmlFor="prop-w-input" className="form-label text-muted small mb-1">Width</label>
                    <input 
                      type="number" 
                      id="prop-w-input"
                      className="form-control form-control-custom form-control-sm"
                      value={selectedElement.width}
                      onChange={(e) => handlePropChange(selectedElement.id, 'width', Math.max(10, parseInt(e.target.value) || 10))}
                    />
                  </div>
                  <div className="col-6">
                    <label htmlFor="prop-h-input" className="form-label text-muted small mb-1">Height</label>
                    <input 
                      type="number" 
                      id="prop-h-input"
                      className="form-control form-control-custom form-control-sm"
                      value={selectedElement.height}
                      onChange={(e) => handlePropChange(selectedElement.id, 'height', Math.max(10, parseInt(e.target.value) || 10))}
                    />
                  </div>
                </div>

                {/* Text specifics properties */}
                {selectedElement.type === 'text' && (
                  <>
                    <div>
                      <label htmlFor="prop-text-input" className="form-label text-muted small mb-1">Text Content</label>
                      <textarea
                        id="prop-text-input"
                        className="form-control form-control-custom w-100"
                        rows="3"
                        value={selectedElement.text}
                        onChange={(e) => handlePropChange(selectedElement.id, 'text', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="prop-fontSize-input" className="form-label text-muted small mb-1">Font Size (px)</label>
                      <input 
                        type="number" 
                        id="prop-fontSize-input"
                        className="form-control form-control-custom"
                        value={selectedElement.fontSize}
                        onChange={(e) => handlePropChange(selectedElement.id, 'fontSize', Math.max(6, parseInt(e.target.value) || 12))}
                      />
                    </div>

                    <div>
                      <label className="form-label text-muted small mb-1">Text Align</label>
                      <div className="btn-group w-100" role="group">
                        <button 
                          type="button" 
                          className={`btn btn-sm btn-secondary-custom ${selectedElement.align === 'left' ? 'active' : ''}`}
                          onClick={() => handlePropChange(selectedElement.id, 'align', 'left')}
                          aria-label="Align Left"
                        >
                          <i className="bi bi-align-left"></i>
                        </button>
                        <button 
                          type="button" 
                          className={`btn btn-sm btn-secondary-custom ${selectedElement.align === 'center' ? 'active' : ''}`}
                          onClick={() => handlePropChange(selectedElement.id, 'align', 'center')}
                          aria-label="Align Center"
                        >
                          <i className="bi bi-align-center"></i>
                        </button>
                        <button 
                          type="button" 
                          className={`btn btn-sm btn-secondary-custom ${selectedElement.align === 'right' ? 'active' : ''}`}
                          onClick={() => handlePropChange(selectedElement.id, 'align', 'right')}
                          aria-label="Align Right"
                        >
                          <i className="bi bi-align-right"></i>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Color (for shapes and texts) */}
                {selectedElement.type !== 'image' && (
                  <div>
                    <label htmlFor="prop-color-input" className="form-label text-muted small mb-1">Color / Fill</label>
                    <div className="d-flex gap-2">
                      <input 
                        type="color" 
                        id="prop-color-input"
                        className="form-control-color border-0 p-0 bg-transparent"
                        style={{ width: '38px', height: '38px', cursor: 'pointer' }}
                        value={selectedElement.color}
                        onChange={(e) => handlePropChange(selectedElement.id, 'color', e.target.value)}
                      />
                      <input 
                        type="text" 
                        className="form-control form-control-custom flex-grow-1"
                        value={selectedElement.color}
                        onChange={(e) => handlePropChange(selectedElement.id, 'color', e.target.value)}
                        maxLength={25}
                      />
                    </div>
                  </div>
                )}

                {/* Duplication & Delete layer shortcuts */}
                <div className="d-flex gap-2 mt-2">
                  <button className="btn btn-secondary-custom flex-grow-1 btn-sm py-2" onClick={() => handleDuplicateElement(selectedElement.id)}>
                    <i className="bi bi-copy me-1"></i> Duplicate
                  </button>
                  <button className="btn btn-outline-danger btn-sm px-3" onClick={() => handleDeleteElement(selectedElement.id)}>
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </div>
            ) : (
              // Default Canvas Adjustments
              <div className="d-flex flex-column gap-3">
                {/* Width & Height */}
                <div className="row">
                  <div className="col-6">
                    <label htmlFor="canvas-width-input" className="form-label text-muted small mb-1">Width (px)</label>
                    <input 
                      type="number" 
                      id="canvas-width-input"
                      className="form-control form-control-custom form-control-sm"
                      min="200"
                      max="2000"
                      value={canvasWidth}
                      onChange={(e) => updateCanvasWidth(e.target.value)}
                    />
                  </div>
                  <div className="col-6">
                    <label htmlFor="canvas-height-input" className="form-label text-muted small mb-1">Height (px)</label>
                    <input 
                      type="number" 
                      id="canvas-height-input"
                      className="form-control form-control-custom form-control-sm"
                      min="200"
                      max="2000"
                      value={canvasHeight}
                      onChange={(e) => updateCanvasHeight(e.target.value)}
                    />
                  </div>
                </div>

                {/* Background color */}
                <div>
                  <label htmlFor="canvas-bg-input" className="form-label text-muted small mb-1">Canvas Background</label>
                  <div className="d-flex gap-2">
                    <input 
                      type="color" 
                      id="canvas-bg-input"
                      className="form-control-color border-0 p-0 bg-transparent"
                      style={{ width: '38px', height: '38px', cursor: 'pointer' }}
                      value={canvasBg}
                      onChange={(e) => setCanvasBg(e.target.value)}
                    />
                    <input 
                      type="text" 
                      className="form-control form-control-custom flex-grow-1"
                      value={canvasBg}
                      onChange={(e) => setCanvasBg(e.target.value)}
                      maxLength={25}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <hr style={{ borderColor: 'var(--border-color)', margin: '5px 0' }} />

          {/* Section: Collaborators Simulation (Feature 9) */}
          <div>
            <div className="text-muted small fw-bold uppercase tracking-wider mb-2">
              <i className="bi bi-people-fill text-primary me-1"></i> Collaborators (Simulated)
            </div>
            
            <p className="text-muted" style={{ fontSize: '11px', lineHeight: 1.3 }}>
              This panel runs a local simulation ticker. Add simulated teammates to populate the active layer logging thread.
            </p>

            {/* List online collabs */}
            <div className="d-flex flex-column gap-2 mb-3 max-h-120" style={{ overflowY: 'auto' }}>
              {collaborators.map((c) => (
                <div key={c.id} className="d-flex align-items-center justify-content-between bg-card border rounded p-2">
                  <div className="d-flex align-items-center gap-2">
                    <div 
                      className="d-flex align-items-center justify-content-center fw-bold rounded-circle text-white text-center"
                      style={{ width: '24px', height: '24px', backgroundColor: c.color, fontSize: '10px' }}
                    >
                      {c.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
                    </div>
                    <span className="small text-main text-truncate" style={{ maxWidth: '140px' }}>{c.name}</span>
                  </div>
                  {c.id !== 'collab-1' && (
                    <button 
                      className="btn btn-link text-danger p-0 text-decoration-none" 
                      onClick={() => handleRemoveCollaborator(c.id)}
                      title="Disconnect collaborator"
                      aria-label="Disconnect collaborator"
                      style={{ fontSize: '12px' }}
                    >
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Add simulated collab form */}
            <form onSubmit={handleAddCollaborator} className="d-flex gap-1.5 mb-3">
              <input 
                type="text" 
                className="form-control form-control-custom form-control-sm flex-grow-1" 
                placeholder="e.g. Jane Smith"
                value={newCollabName}
                onChange={(e) => setNewCollabName(e.target.value)}
                maxLength={20}
              />
              <button type="submit" className="btn btn-sm btn-primary-custom" style={{ padding: '4px 10px' }}>
                Join
              </button>
            </form>

            {/* Activity Ticker log */}
            <div className="text-muted small fw-bold mb-1" style={{ fontSize: '10px' }}>ACTIVITY LIVE FEED</div>
            <div className="activity-ticker">
              {activityLog.map((log) => (
                <div className="activity-item" key={log.id}>
                  <strong className="text-main" style={{ fontSize: '10px' }}>{log.time}</strong> - {log.text}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
