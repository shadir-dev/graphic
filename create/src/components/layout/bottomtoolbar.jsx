import { FaPlay, FaPause, FaSearchMinus, FaSearchPlus } from "react-icons/fa";

export default function BottomToolbar() {
  return (
    <div className="bottom-toolbar">
      <div className="toolbar-section">
        <button><FaSearchMinus /></button>
        <span className="zoom-text">100%</span>
        <button><FaSearchPlus /></button>
      </div>

      <div className="toolbar-section">
        <button><FaPlay /></button>
        <button><FaPause /></button>
      </div>

      <div className="toolbar-section">
        <span>Canvas: 1920 × 1080</span>
      </div>
    </div>
  );
}
