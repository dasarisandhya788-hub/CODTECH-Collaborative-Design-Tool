# Collaborative Design Tool

A professional browser-based interactive design editor that allows users to create and edit custom canvases using rich typography, vector shapes, backgrounds, and local images. The tool runs completely client-side, featuring localStorage persistence, canvas image rendering exports (PNG), and a simulation sidebar for remote multiplayer collaborations.

---

### 🎓 Internship Information
- **Intern ID:** CITS8539
- **Full Name:** Dasari Sandhya
- **No. of Weeks:** 4 Weeks
- **Project Name:** Collaborative Design Tool
- **Submission Domain:** Full Stack Web Development MVP

---

## 🎯 Project Scope & Purpose
This application was built as an internship submission MVP. It demonstrates:
1. **Interactive Canvas Operations**: Core canvas transformations (scale, move, position, customize layers).
2. **Offline-First Persistence**: Direct serialization of vector nodes and canvas geometry to the browser's `localStorage` namespace.
3. **High-Fidelity UI Layouts**: Modern dark/light theme options, gridlines workspace, and properties inspector matching top-tier vector drawing suites.
4. **Offline Export Engine**: Custom Canvas drawing algorithm that generates pixel-perfect PNG renders with word-wrapped texts and local images.

## 🚀 Key Features

*   **Landing Page**: Elegant hero visualizer, cards summarizing capabilities, and dashboard navigation.
*   **Design Dashboard**: Save system dashboard listing all local projects with their canvas dimensions, update date, and active collaborator avatar stacks.
*   **Vector Drawing Tools**: Add text elements, adjust styling (size, color, horizontal alignment), add shapes (Rectangles, Circles, Triangles), and upload images.
*   **Canvas inspector properties**: Modify background colors, names, and width/height dimensions.
*   **Drag & Drop Controls**: Native drag movement of canvas nodes with automatic canvas boundary wrapping and bottom-right corner resizing.
*   **Undo & Redo Stacks**: Standard history manager keeping track of added, modified, scaled, or deleted nodes. Key-bindings supported (`Ctrl+Z`, `Ctrl+Y`).
*   **PNG Downloads**: Fully programmatically compiled PNG outputs with custom multi-line text drawers.
*   **Collaboration Simulation**: Live ticker simulation displaying imaginary action logs of remote team members working on active nodes.

## 🛠️ Technologies Used

*   **Core**: HTML5, CSS3, JavaScript (ES6)
*   **Framework**: [React.js](https://react.dev/) (v18)
*   **Build Pipeline**: [Vite](https://vite.dev/) (Fast Hot Module Replacement)
*   **Styling**: [Bootstrap 5.3 CSS](https://getbootstrap.com/) & Custom variables for Dark/Light theme switches.
*   **Icons**: [Bootstrap Icons](https://icons.getbootstrap.com/)
*   **Database**: Browser `localStorage` sandbox.

## 📂 Project Structure

```text
CODTECH-Collaborative-Design-Tool/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vite.config.js
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── Dashboard.jsx
        ├── Editor.jsx
        ├── LandingPage.jsx
        └── Preview.jsx
```

## 💻 Installation & Running Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed.

### Setup Steps
1. Navigate into the project directory:
   ```bash
   cd CODTECH-Collaborative-Design-Tool
   ```

2. Install the necessary dependencies (Vite, React, React DOM):
   ```bash
   npm install
   ```

3. Spin up the development local server:
   ```bash
   npm run dev
   ```
   Open the browser at `http://localhost:3000` to interact with the workspace!

4. Build for production compilation:
   ```bash
   npm run build
   ```
   The compiled project files will output to the `/dist` directory.

## 🎨 Screenshots
### Landing Dashboard
![Landing Dashboard](screenshots/landing-page.png)

### Canvas Workspace
![Canvas Workspace](screenshots/design-editor.png)

### Design Preview
![Design Preview](screenshots/preview.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## 🔮 Future Enhancements
*   **Real-Time Multiplayer WebSockets**: Syncing edits across active instances using Socket.io or WebRTC.
*   **Freehand Pen Drawing tool**: Adding a brush layer to draw free-form illustrations.
*   **Complex Shape SVGs**: Supporting standard path imports and SVG layers drawing.

---

**Author**: Dasari Sandhya  
**Intern ID**: CT-5694  
*CODTECH IT Solutions Full Stack Web Development Internship*
