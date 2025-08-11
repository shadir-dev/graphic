export default function QuickActions({ onExport, onUndo, onRedo }) {
  return (
    <div className="flex gap-2 mt-2">
      <button
        onClick={onUndo}
        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
      >
        Undo
      </button>
      <button
        onClick={onRedo}
        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
      >
        Redo
      </button>
      <button
        onClick={onExport}
        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
      >
        Export
      </button>
    </div>
  );
}
