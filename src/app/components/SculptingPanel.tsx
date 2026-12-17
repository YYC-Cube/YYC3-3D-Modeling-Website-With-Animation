import { Move, Maximize2, Minimize2, RotateCw } from 'lucide-react';

interface SculptingPanelProps {
  activeTool: string;
  onToolChange: (tool: string) => void;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  brushStrength: number;
  onBrushStrengthChange: (strength: number) => void;
}

export default function SculptingPanel({
  activeTool,
  onToolChange,
  brushSize,
  onBrushSizeChange,
  brushStrength,
  onBrushStrengthChange
}: SculptingPanelProps) {
  const tools = [
    { id: 'move', icon: Move, label: 'Move', color: 'bg-blue-600' },
    { id: 'scale', icon: Maximize2, label: 'Scale', color: 'bg-green-600' },
    { id: 'rotate', icon: RotateCw, label: 'Rotate', color: 'bg-purple-600' },
    { id: 'grab', icon: Minimize2, label: 'Grab', color: 'bg-orange-600' },
  ];

  return (
    <div className="bg-[#2a2a2a] border-b border-[#444] p-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white">Sculpting Tools:</h3>
          <div className="flex gap-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => onToolChange(tool.id)}
                  className={`p-2 rounded transition-colors ${
                    activeTool === tool.id
                      ? tool.color
                      : 'bg-[#3a3a3a] hover:bg-[#4a4a4a]'
                  } text-white`}
                  title={tool.label}
                >
                  <Icon size={18} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400 whitespace-nowrap">Brush Size:</label>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.1"
            value={brushSize}
            onChange={(e) => onBrushSizeChange(parseFloat(e.target.value))}
            className="w-32"
          />
          <span className="text-xs text-white w-8">{brushSize.toFixed(1)}</span>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400 whitespace-nowrap">Strength:</label>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={brushStrength}
            onChange={(e) => onBrushStrengthChange(parseFloat(e.target.value))}
            className="w-32"
          />
          <span className="text-xs text-white w-8">{(brushStrength * 100).toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
}
