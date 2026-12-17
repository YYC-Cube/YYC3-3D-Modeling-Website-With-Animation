import { Plus, Minus, Link, Trash2 } from 'lucide-react';

export interface Bone {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  length: number;
  parentId: string | null;
  children: string[];
}

interface RiggingPanelProps {
  bones: Bone[];
  selectedBoneId: string | null;
  onSelectBone: (id: string | null) => void;
  onAddBone: () => void;
  onDeleteBone: (id: string) => void;
  onUpdateBone: (id: string, updates: Partial<Bone>) => void;
  onAutoRig: () => void;
}

export default function RiggingPanel({
  bones,
  selectedBoneId,
  onSelectBone,
  onAddBone,
  onDeleteBone,
  onUpdateBone,
  onAutoRig
}: RiggingPanelProps) {
  const selectedBone = bones.find(b => b.id === selectedBoneId);

  return (
    <div className="w-80 bg-[#2a2a2a] border-l border-[#444] p-6 text-white overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Rigging</h2>
        <button
          onClick={onAutoRig}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
        >
          Auto-Rig
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <button
          onClick={onAddBone}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded transition-colors"
        >
          <Plus size={18} />
          Add Bone
        </button>

        <div className="bg-[#1a1a1a] rounded p-3 max-h-60 overflow-y-auto">
          <h3 className="text-sm font-semibold mb-2 text-gray-400">Bone Hierarchy</h3>
          {bones.length === 0 ? (
            <p className="text-xs text-gray-500">No bones yet. Add or auto-rig.</p>
          ) : (
            <div className="space-y-1">
              {bones.map((bone) => (
                <div
                  key={bone.id}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                    selectedBoneId === bone.id
                      ? 'bg-blue-600'
                      : 'hover:bg-[#2a2a2a]'
                  }`}
                  onClick={() => onSelectBone(bone.id)}
                >
                  <div className="flex items-center gap-2">
                    {bone.parentId && <span className="text-gray-500 text-xs">└─</span>}
                    <span className="text-sm">{bone.name}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteBone(bone.id);
                    }}
                    className="p-1 hover:bg-red-600 rounded transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedBone && (
        <div className="space-y-4 pt-4 border-t border-[#444]">
          <div>
            <label className="block text-sm font-semibold mb-2">Bone Name</label>
            <input
              type="text"
              value={selectedBone.name}
              onChange={(e) => onUpdateBone(selectedBone.id, { name: e.target.value })}
              className="w-full bg-[#3a3a3a] px-3 py-2 rounded text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Length</label>
            <input
              type="number"
              value={selectedBone.length.toFixed(2)}
              onChange={(e) => onUpdateBone(selectedBone.id, { length: parseFloat(e.target.value) || 0.5 })}
              className="w-full bg-[#3a3a3a] px-3 py-2 rounded text-sm"
              step="0.1"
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
                    value={selectedBone.position[index]}
                    onChange={(e) => {
                      const newPosition = [...selectedBone.position] as [number, number, number];
                      newPosition[index] = parseFloat(e.target.value);
                      onUpdateBone(selectedBone.id, { position: newPosition });
                    }}
                    className="flex-1"
                  />
                  <input
                    type="number"
                    value={selectedBone.position[index].toFixed(1)}
                    onChange={(e) => {
                      const newPosition = [...selectedBone.position] as [number, number, number];
                      newPosition[index] = parseFloat(e.target.value) || 0;
                      onUpdateBone(selectedBone.id, { position: newPosition });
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
                    min={-Math.PI}
                    max={Math.PI}
                    step="0.1"
                    value={selectedBone.rotation[index]}
                    onChange={(e) => {
                      const newRotation = [...selectedBone.rotation] as [number, number, number];
                      newRotation[index] = parseFloat(e.target.value);
                      onUpdateBone(selectedBone.id, { rotation: newRotation });
                    }}
                    className="flex-1"
                  />
                  <input
                    type="number"
                    value={(selectedBone.rotation[index] * 180 / Math.PI).toFixed(0)}
                    onChange={(e) => {
                      const newRotation = [...selectedBone.rotation] as [number, number, number];
                      newRotation[index] = (parseFloat(e.target.value) || 0) * Math.PI / 180;
                      onUpdateBone(selectedBone.id, { rotation: newRotation });
                    }}
                    className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-right"
                  />
                  <span className="text-xs text-gray-400">°</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
