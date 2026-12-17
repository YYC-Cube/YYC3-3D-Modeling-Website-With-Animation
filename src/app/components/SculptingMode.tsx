import { Suspense, useState } from 'react';
import Scene3DAdvanced from './Scene3DAdvanced';
import SculptingPanel from './SculptingPanel';
import { Move, Maximize2, Minimize2, RotateCw, Eraser, Power } from 'lucide-react';

interface Model {
  id: string;
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  imageUrl?: string;
}

interface SculptingModeProps {
  models: Model[];
  selectedId: string | null;
  onSelectModel: (id: string) => void;
  onUpdateModel: (updates: Partial<Model>) => void;
  activeTool: string;
  onToolChange: (tool: string) => void;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  brushStrength: number;
  onBrushStrengthChange: (strength: number) => void;
  backgroundImage: string | null;
}

export default function SculptingMode({
  models,
  selectedId,
  onSelectModel,
  onUpdateModel,
  activeTool,
  onToolChange,
  brushSize,
  onBrushSizeChange,
  brushStrength,
  onBrushStrengthChange,
  backgroundImage
}: SculptingModeProps) {
  const [sculptEnabled, setSculptEnabled] = useState(false);
  const sculptingTools = [
    { id: 'grab', icon: Move, label: 'Grab', description: 'Pull and push vertices' },
    { id: 'smooth', icon: Minimize2, label: 'Smooth', description: 'Smooth surface' },
    { id: 'inflate', icon: Maximize2, label: 'Inflate', description: 'Expand surface' },
    { id: 'pinch', icon: RotateCw, label: 'Pinch', description: 'Pinch vertices together' },
    { id: 'flatten', icon: Eraser, label: 'Flatten', description: 'Flatten surface' },
  ];

  return (
    <>
      <div className="flex-none">
        <div className="bg-[#2a2a2a] border-b border-[#444] px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Sculpting Mode</h3>
            <p className="text-sm text-gray-400 mt-1">
              {sculptEnabled ? 'Sculpting is active' : 'Enable sculpt mode to start sculpting'}
            </p>
          </div>
          <button
            onClick={() => setSculptEnabled(!sculptEnabled)}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg font-medium transition-all shadow-lg ${
              sculptEnabled
                ? 'bg-gradient-to-r from-green-600 to-green-500 text-white scale-105'
                : 'bg-gradient-to-r from-gray-600 to-gray-500 text-white hover:from-gray-500 hover:to-gray-400'
            }`}
          >
            <Power size={20} />
            <span>{sculptEnabled ? 'Sculpt Mode: ON' : 'Sculpt Mode: OFF'}</span>
          </button>
        </div>

        {sculptEnabled && (
          <>
            <SculptingPanel
              activeTool={activeTool}
              onToolChange={onToolChange}
              brushSize={brushSize}
              onBrushSizeChange={onBrushSizeChange}
              brushStrength={brushStrength}
              onBrushStrengthChange={onBrushStrengthChange}
            />
            <div className="bg-[#2a2a2a] border-b border-[#444] px-6 py-4">
              <h3 className="text-sm font-semibold text-white mb-3">Advanced Sculpting Tools</h3>
              <div className="grid grid-cols-5 gap-3">
                {sculptingTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => onToolChange(tool.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                        activeTool === tool.id
                          ? 'bg-gradient-to-br from-purple-600 to-purple-500 text-white shadow-lg scale-105'
                          : 'bg-[#3a3a3a] text-gray-400 hover:bg-[#4a4a4a]'
                      }`}
                      title={tool.description}
                    >
                      <Icon size={24} />
                      <span className="text-xs font-medium">{tool.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {!selectedId && sculptEnabled && (
          <div className="bg-[#2a2a2a] border-b border-[#444] px-6 py-3">
            <div className="p-3 bg-yellow-600/20 border border-yellow-600/50 rounded text-yellow-200 text-sm">
              ⚠️ Select a model to start sculpting
            </div>
          </div>
        )}

        {!sculptEnabled && (
          <div className="bg-[#2a2a2a] border-b border-[#444] px-6 py-4">
            <div className="p-4 bg-blue-600/20 border border-blue-600/50 rounded text-blue-200">
              <p className="font-medium mb-2">💡 Sculpt Mode is OFF</p>
              <p className="text-sm">
                Turn on Sculpt Mode above to enable sculpting tools. When off, you can freely navigate and scroll the viewport.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 flex min-h-0">
        <div className="flex-1">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a] text-white">
              Loading 3D Scene...
            </div>
          }>
            <Scene3DAdvanced
              models={models}
              selectedId={selectedId}
              onSelectModel={onSelectModel}
              bones={[]}
              selectedBoneId={null}
              onSelectBone={() => {}}
              showBones={false}
              backgroundImage={backgroundImage}
            />
          </Suspense>
        </div>
        <div className="w-80 bg-[#2a2a2a] border-l border-[#444] p-6 text-white">
          <h2 className="text-xl font-bold mb-4">Sculpt Info</h2>

          <div className="mb-4 p-4 bg-[#1a1a1a] rounded">
            <p className="text-sm text-gray-400 mb-2">Sculpt Mode</p>
            <p className={`text-lg font-semibold ${sculptEnabled ? 'text-green-400' : 'text-gray-500'}`}>
              {sculptEnabled ? '● Active' : '○ Inactive'}
            </p>
          </div>

          {selectedId && sculptEnabled ? (
            <div className="space-y-4">
              <div className="p-4 bg-[#1a1a1a] rounded">
                <p className="text-sm text-gray-400 mb-2">Active Tool</p>
                <p className="text-lg font-semibold capitalize">{activeTool}</p>
              </div>
              <div className="p-4 bg-[#1a1a1a] rounded">
                <p className="text-sm text-gray-400 mb-2">Brush Settings</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Size:</span>
                    <span className="font-semibold">{brushSize.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Strength:</span>
                    <span className="font-semibold">{(brushStrength * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-blue-600/20 border border-blue-600/50 rounded text-blue-200 text-sm">
                💡 Click and drag on the model to sculpt
              </div>
            </div>
          ) : !sculptEnabled ? (
            <div className="p-4 bg-gray-600/20 border border-gray-600/50 rounded text-gray-300 text-sm">
              Enable Sculpt Mode to start sculpting
            </div>
          ) : (
            <p className="text-sm text-gray-400">Select a model to see sculpting info</p>
          )}
        </div>
      </div>
    </>
  );
}
