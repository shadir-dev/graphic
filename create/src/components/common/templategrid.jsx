export default function TemplateGrid({ templates = [], onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {templates.length === 0 ? (
        <p className="text-gray-400 text-sm">No templates available</p>
      ) : (
        templates.map((tpl, index) => (
          <div
            key={index}
            onClick={() => onSelect && onSelect(tpl)}
            className="h-20 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 cursor-pointer"
          >
            {tpl.name || `Template ${index + 1}`}
          </div>
        ))
      )}
    </div>
  );
}
