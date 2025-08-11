export default function Welcome({ onQuickAction }) {
  const quickActions = [
    { key: "logo", name: "Logo", color: "bg-blue-500" },
    { key: "poster", name: "Poster", color: "bg-green-500" },
    { key: "cv", name: "CV", color: "bg-purple-500" },
    { key: "photo", name: "Photo Edit", color: "bg-orange-500" },
    { key: "video", name: "Video Edit", color: "bg-pink-500" },
  ];

  return (
    <div className="flex-1 bg-white m-4 rounded-xl shadow p-6 flex flex-col gap-6 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-800">Welcome to Shadir Creative Suite</h1>

      <div className="grid grid-cols-5 gap-4">
        {quickActions.map(item => (
          <div
            key={item.key}
            onClick={() => onQuickAction(item.key)}
            className={`${item.color} p-6 text-white rounded-xl shadow hover:opacity-90 cursor-pointer flex items-center justify-center font-semibold transition`}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
