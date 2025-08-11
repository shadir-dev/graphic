import ColorPicker from "../UI/colorpicker";

export default function PropertyPanel({ selected, onChange }) {
  if (!selected) {
    return <p className="text-gray-400 text-sm">Select an element to edit</p>;
  }

  const handleChange = (key, value) => {
    onChange({ ...selected, [key]: value });
  };

  return (
    <div className="flex flex-col gap-2 text-sm text-gray-700">
      <label>
        X Position
        <input
          type="number"
          value={selected.x || 0}
          onChange={(e) => handleChange("x", Number(e.target.value))}
          className="border rounded px-2 py-1 w-full"
        />
      </label>
      <label>
        Y Position
        <input
          type="number"
          value={selected.y || 0}
          onChange={(e) => handleChange("y", Number(e.target.value))}
          className="border rounded px-2 py-1 w-full"
        />
      </label>

      {/* ✅ Using ColorPicker here */}
      <ColorPicker
        value={selected.fill || "#000000"}
        onChange={(color) => handleChange("fill", color)}
      />
    </div>
  );
}
