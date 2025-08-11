export default function Sidebar({ onSelect }) {
  const editors = [
    { key: "logo", name: "Logo" },
    { key: "poster", name: "Poster" },
    { key: "cv", name: "CV" },
    { key: "photo", name: "Photo Edit" },
    { key: "video", name: "Video Edit" },
  ];

  return (
    <aside className="w-64 bg-gray-50 border-r px-4 py-6 flex flex-col gap-8">
      <div>
        <h2 className="font-semibold mb-2 text-gray-700">Create New</h2>
        <ul className="space-y-2">
          {editors.map(item => (
            <li
              key={item.key}
              onClick={() => onSelect(item.key)}
              className="p-2 bg-white rounded shadow hover:bg-gray-100 cursor-pointer transition"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
