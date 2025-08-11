import { useState } from "react";
import LayerList from "../common/layerlist";
import PropertyPanel from "../common/propertypanel";
import TemplateGrid from "../common/templategrid";
import QuickActions from "../common/quickactions";

export default function RightPanel() {
  // Example state for layers
  const [layers, setLayers] = useState([
    { name: "Rectangle 1", x: 50, y: 50, fill: "#a2b5c2ff" },
    { name: "Text 1", x: 100, y: 100, fill: "#000000" },
  ]);

  const [selectedIndex, setSelectedIndex] = useState(null);

  // Dummy template data
  const templates = [
    { name: "Business Poster" },
    { name: "Creative Logo" },
    { name: "CV Template" },
  ];

  // Handlers
  const handleSelectLayer = (index) => {
    setSelectedIndex(index);
  };

  const handleChangeLayer = (updatedLayer) => {
    const newLayers = [...layers];
    newLayers[selectedIndex] = updatedLayer;
    setLayers(newLayers);
  };

  const handleExport = () => {
    alert("Exporting current design as PNG... (Konva export to be added)");
  };

  const handleUndo = () => {
    alert("Undo action triggered");
  };

  const handleRedo = () => {
    alert("Redo action triggered");
  };

  return (
    <aside className="w-72 bg-gray-50 border-l p-4 flex flex-col gap-6 overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-700">Right Panel</h2>

      {/* Layers Section */}
      <div>
        <h3 className="text-gray-600 font-semibold mb-2">Layers</h3>
        <LayerList layers={layers} onSelect={handleSelectLayer} />
      </div>

      {/* Property Panel */}
      <div>
        <h3 className="text-gray-600 font-semibold mb-2">Properties</h3>
        <PropertyPanel
          selected={selectedIndex !== null ? layers[selectedIndex] : null}
          onChange={handleChangeLayer}
        />
      </div>

      {/* Template Grid */}
      <div>
        <h3 className="text-gray-600 font-semibold mb-2">Templates</h3>
        <TemplateGrid templates={templates} onSelect={(tpl) => alert(`Selected: ${tpl.name}`)} />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-gray-600 font-semibold mb-2">Quick Actions</h3>
        <QuickActions onExport={handleExport} onUndo={handleUndo} onRedo={handleRedo} />
      </div>
    </aside>
  );
}
