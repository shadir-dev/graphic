export default function LayerList({ layers = [], onSelect }) {
  return (
    <div className="flex flex-col gap-2 text-gray-700">
      {layers.length === 0 ? (
        <p className="text-gray-400 text-sm">No layers yet</p>
      ) : (
        layers.map((layer, index) => (
          <div
            key={index}
            onClick={() => onSelect && onSelect(index)}
            className="p-2 rounded bg-gray-100 hover:bg-gray-200 cursor-pointer"
          >
            {layer.name || `Layer ${index + 1}`}
          </div>
        ))
      )}
    </div>
  );
}
