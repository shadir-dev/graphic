import { useState } from "react";
import './App.css';

import Navbar from "./components/layout/navbar";
import Sidebar from "./components/layout/sidebar";
import RightPanel from "./components/layout/rightpanel";
import Welcome from "./components/home/welcome";
import BottomToolbar from "./components/layout/bottomtoolbar";


import LogoEditor from "./components/editors/logoeditor";
import PosterEditor from "./components/editors/postereditor";
import CVEditor from "./components/editors/cveditor";
import PhotoEditor from "./components/editors/photoeditor";
import VideoEditor from "./components/editors/videoeditor";

function App() {
  const [activePage, setActivePage] = useState("home");

  const renderCenterPanel = () => {
    switch (activePage) {
      case "logo":
        return <LogoEditor />;
      case "poster":
        return <PosterEditor />;
      case "cv":
        return <CVEditor />;
      case "photo":
        return <PhotoEditor />;
      case "video":
        return <VideoEditor />;
      default:
        return <Welcome onQuickAction={setActivePage} />;
    }
  };

  return (
    <div className="app-container">
      {/* NAVBAR */}
      <Navbar />

      {/* MAIN FLEX LAYOUT */}
      <div className="layout">
        {/* LEFT SIDEBAR */}
        <aside className="sidebar">
          <Sidebar onSelect={setActivePage} />
        </aside>

        {/* CENTER PANEL */}
        <main className="main-panel">
          {renderCenterPanel()}
        </main>

        {/* RIGHT PANEL */}
        <div className="rightpanel">
          <RightPanel />
        </div>
      </div>
       {/* BOTTOM TOOLBAR */}
      <BottomToolbar />
    </div>
    
  );
}

export default App;
