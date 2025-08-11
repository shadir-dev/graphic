import { Stage, Layer, Rect, Text } from "react-konva";
import { useState } from "react";

export default function LogoEditor() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div className="flex-1 bg-white m-4 rounded-xl shadow p-2 overflow-auto">
      <Stage width={800} height={500} className="border rounded mx-auto">
        <Layer>
          <Text text="Drag the rectangle to design your logo" x={10} y={10} fontSize={18} />
          <Rect
            x={pos.x}
            y={pos.y}
            width={120}
            height={120}
            fill="blue"
            draggable
            onDragMove={(e) => setPos({ x: e.target.x(), y: e.target.y() })}
          />
        </Layer>
      </Stage>
    </div>
  );
}
