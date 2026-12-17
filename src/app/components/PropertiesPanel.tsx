import { Trash2 } from 'lucide-react';

interface Model {
  id: string;
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
}

interface PropertiesPanelProps {
  model: Model | null;
  onUpdate: (updates: Partial<Model>) => void;
  onDelete: () => void;
}

export default function PropertiesPanel({ model, onUpdate, onDelete }: PropertiesPanelProps) {
  if (!model) {
    return (
      <div className="w-80 bg-[#2a2a2a] border-l border-[#444] p-6 text-white">
        <h2 className="text-xl font-bold mb-4">Properties</h2>
        <p className="text-gray-400 text-sm">Select a model to edit its properties</p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-[#2a2a2a] border-l border-[#444] p-6 text-white overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Properties</h2>
        <button
          onClick={onDelete}
          className="p-2 bg-red-600 hover:bg-red-700 rounded transition-colors"
          title="Delete Model"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Geometry</label>
          <p className="text-sm text-gray-400 capitalize">{model.geometry}</p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Color</label>
          <input
            type="color"
            value={model.color}
            onChange={(e) => onUpdate({ color: e.target.value })}
            className="w-full h-10 rounded cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3">Position</label>
          <div className="space-y-2">
            {(['X', 'Y', 'Z'] as const).map((axis, index) => (
              <div key={axis} className="flex items-center gap-2">
                <span className="text-xs w-4 text-gray-400">{axis}</span>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={model.position[index]}
                  onChange={(e) => {
                    const newPosition = [...model.position] as [number, number, number];
                    newPosition[index] = parseFloat(e.target.value);
                    onUpdate({ position: newPosition });
                  }}
                  className="flex-1"
                />
                <input
                  type="number"
                  value={model.position[index].toFixed(1)}
                  onChange={(e) => {
                    const newPosition = [...model.position] as [number, number, number];
                    newPosition[index] = parseFloat(e.target.value) || 0;
                    onUpdate({ position: newPosition });
                  }}
                  className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-right"
                  step="0.1"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3">Rotation</label>
          <div className="space-y-2">
            {(['X', 'Y', 'Z'] as const).map((axis, index) => (
              <div key={axis} className="flex items-center gap-2">
                <span className="text-xs w-4 text-gray-400">{axis}</span>
                <input
                  type="range"
                  min="0"
                  max={Math.PI * 2}
                  step="0.1"
                  value={model.rotation[index]}
                  onChange={(e) => {
                    const newRotation = [...model.rotation] as [number, number, number];
                    newRotation[index] = parseFloat(e.target.value);
                    onUpdate({ rotation: newRotation });
                  }}
                  className="flex-1"
                />
                <input
                  type="number"
                  value={(model.rotation[index] * 180 / Math.PI).toFixed(0)}
                  onChange={(e) => {
                    const newRotation = [...model.rotation] as [number, number, number];
                    newRotation[index] = (parseFloat(e.target.value) || 0) * Math.PI / 180;
                    onUpdate({ rotation: newRotation });
                  }}
                  className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-right"
                />
                <span className="text-xs text-gray-400">°</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3">Scale</label>
          <div className="space-y-2">
            {(['X', 'Y', 'Z'] as const).map((axis, index) => (
              <div key={axis} className="flex items-center gap-2">
                <span className="text-xs w-4 text-gray-400">{axis}</span>
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={model.scale[index]}
                  onChange={(e) => {
                    const newScale = [...model.scale] as [number, number, number];
                    newScale[index] = parseFloat(e.target.value);
                    onUpdate({ scale: newScale });
                  }}
                  className="flex-1"
                />
                <input
                  type="number"
                  value={model.scale[index].toFixed(1)}
                  onChange={(e) => {
                    const newScale = [...model.scale] as [number, number, number];
                    newScale[index] = parseFloat(e.target.value) || 0.1;
                    onUpdate({ scale: newScale });
                  }}
                  className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-right"
                  step="0.1"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
