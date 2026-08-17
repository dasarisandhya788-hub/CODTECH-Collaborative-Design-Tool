import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import Preview from './components/Preview';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('codtech_theme') || 'dark';
  });
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'dashboard', 'editor', 'preview'
  const [designs, setDesigns] = useState([]);
  const [activeDesign, setActiveDesign] = useState(null);
  const [toast, setToast] = useState(null);

  // Initialize and load designs from localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('codtech_theme', theme);
  }, [theme]);

  useEffect(() => {
    const saved = localStorage.getItem('codtech_designs');
    if (saved) {
      try {
        setDesigns(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse designs', e);
        setDesigns([]);
      }
    } else {
      // Prepopulate with a beautiful sample design on first load
      const sampleDesign = {
        id: 'sample-project',
        name: 'Vibrant Campaign Banner',
        width: 800,
        height: 500,
        background: '#1e1b4b', // Indigo background
        elements: [
          {
            id: 'el-1',
            type: 'text',
            x: 100,
            y: 80,
            width: 600,
            height: 100,
            color: '#6366f1',
            text: 'COLLABORATIVE DESIGN TOOL',
            fontSize: 32,
            align: 'center'
          },
          {
            id: 'el-2',
            type: 'text',
            x: 100,
            y: 180,
            width: 600,
            height: 80,
            color: '#34d399', // Green accent
            text: 'Empowering Remote Creative Teams',
            fontSize: 24,
            align: 'center'
          },
          {
            id: 'el-3',
            type: 'shape',
            shapeType: 'rect',
            x: 250,
            y: 280,
            width: 300,
            height: 120,
            color: 'rgba(99, 102, 241, 0.2)'
          },
          {
            id: 'el-4',
            type: 'text',
            x: 270,
            y: 320,
            width: 260,
            height: 50,
            color: '#ffffff',
            text: 'Double click to edit any text!',
            fontSize: 16,
            align: 'center'
          }
        ],
        collaborators: [
          { id: 'collab-1', name: 'Sandhya D. (You)', color: '#6366f1' },
          { id: 'collab-2', name: 'Vikas Sharma', color: '#10b981' },
          { id: 'collab-3', name: 'Aria Chen', color: '#f59e0b' }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setDesigns([sampleDesign]);
      localStorage.setItem('codtech_designs', JSON.stringify([sampleDesign]));
    }
  }, []);

  const showToastMessage = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // CRUD operations
  const handleSaveDesign = (updatedDesign) => {
    const time = new Date().toISOString();
    const updated = {
      ...updatedDesign,
      updatedAt: time
    };

    let newDesigns = [];
    const exists = designs.some(d => d.id === updated.id);
    if (exists) {
      newDesigns = designs.map(d => (d.id === updated.id ? updated : d));
    } else {
      updated.createdAt = time;
      newDesigns = [updated, ...designs];
    }

    setDesigns(newDesigns);
    localStorage.setItem('codtech_designs', JSON.stringify(newDesigns));
    setActiveDesign(updated);
    showToastMessage(`Design "${updated.name}" saved successfully!`);
  };

  const handleDeleteDesign = (id) => {
    const toDelete = designs.find(d => d.id === id);
    const newDesigns = designs.filter(d => d.id !== id);
    setDesigns(newDesigns);
    localStorage.setItem('codtech_designs', JSON.stringify(newDesigns));
    
    if (activeDesign && activeDesign.id === id) {
      setActiveDesign(null);
      setCurrentView('dashboard');
    }
    showToastMessage(`Deleted design "${toDelete ? toDelete.name : 'Project'}"`);
  };

  const handleCreateDesign = (name, width, height, background) => {
    // Validate inputs
    if (!name.trim()) {
      showToastMessage('Design name cannot be empty', 'danger');
      return;
    }
    const w = parseInt(width);
    const h = parseInt(height);
    if (isNaN(w) || w < 200 || w > 2000 || isNaN(h) || h < 200 || h > 2000) {
      showToastMessage('Canvas width/height must be between 200px and 2000px', 'danger');
      return;
    }

    const newDesign = {
      id: 'design_' + Date.now(),
      name: name.trim(),
      width: w,
      height: h,
      background: background || '#ffffff',
      elements: [],
      collaborators: [
        { id: 'collab-1', name: 'Sandhya D. (You)', color: '#6366f1' }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const newDesigns = [newDesign, ...designs];
    setDesigns(newDesigns);
    localStorage.setItem('codtech_designs', JSON.stringify(newDesigns));
    setActiveDesign(newDesign);
    setCurrentView('editor');
    showToastMessage(`Created new design: "${newDesign.name}"`);
  };

  const handleOpenDesign = (design) => {
    setActiveDesign(design);
    setCurrentView('editor');
  };

  return (
    <div className="min-h-100 d-flex flex-column">
      {/* Dynamic Toast System */}
      {toast && (
        <div 
          className={`position-fixed bottom-0 start-50 translate-middle-x mb-4 z-3 alert alert-${toast.type} shadow-lg d-flex align-items-center gap-2`}
          role="alert"
          style={{ minWidth: '300px', animation: 'slideUp 0.25s ease' }}
        >
          <i className={`bi bi-${toast.type === 'danger' ? 'exclamation-triangle-fill' : 'check-circle-fill'}`}></i>
          <div>{toast.message}</div>
        </div>
      )}

      {/* Navigation routing */}
      {currentView === 'landing' && (
        <LandingPage 
          onStart={() => setCurrentView('dashboard')} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}

      {currentView === 'dashboard' && (
        <Dashboard 
          designs={designs}
          onCreate={handleCreateDesign}
          onOpen={handleOpenDesign}
          onDelete={handleDeleteDesign}
          onBackToHome={() => setCurrentView('landing')}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}

      {currentView === 'editor' && activeDesign && (
        <Editor 
          design={activeDesign}
          onSave={handleSaveDesign}
          onClose={() => setCurrentView('dashboard')}
          onPreview={() => setCurrentView('preview')}
          theme={theme}
          toggleTheme={toggleTheme}
          showToast={showToastMessage}
        />
      )}

      {currentView === 'preview' && activeDesign && (
        <Preview 
          design={activeDesign}
          onClose={() => setCurrentView('editor')}
        />
      )}
    </div>
  );
}
