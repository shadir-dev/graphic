import { useState } from "react";

export default function ColorPicker({ value = "#000000", onChange }) {
  const [color, setColor] = useState(value);

  const handleChange = (e) => {
    const newColor = e.target.value;
    setColor(newColor);
    if (onChange) onChange(newColor);
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-500">Pick Color</label>
      <input
        type="color"
        value={color}
        onChange={handleChange}
        className="w-full h-8 cursor-pointer rounded"
      />
    </div>
  );
}
