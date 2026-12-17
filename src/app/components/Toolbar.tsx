import { Box, Circle, Square, Database, TriangleAlert, RectangleHorizontal } from 'lucide-react';

interface ToolbarProps {
  onAddModel: (geometry: string) => void;
}

export default function Toolbar({ onAddModel }: ToolbarProps) {
  const tools = [
    { icon: Box, geometry: 'box', label: 'Box' },
    { icon: Circle, geometry: 'sphere', label: 'Sphere' },
    { icon: Database, geometry: 'cylinder', label: 'Cylinder' },
    { icon: TriangleAlert, geometry: 'cone', label: 'Cone' },
    { icon: Circle, geometry: 'torus', label: 'Torus' },
    { icon: Square, geometry: 'plane', label: 'Plane' },
  ];

  return (
    <div className="flex gap-2 p-4 bg-[#2a2a2a] border-b border-[#444]">
      <h3 className="text-sm font-semibold text-white mr-4 self-center">Add Primitive:</h3>
      {tools.map((tool) => {
        const Icon = tool.icon;
        return (
          <button
            key={tool.geometry}
            onClick={() => onAddModel(tool.geometry)}
            className="flex items-center gap-2 px-4 py-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title={tool.label}
          >
            <Icon size={20} />
            <span className="text-sm">{tool.label}</span>
          </button>
        );
      })}
    </div>
  );
}
