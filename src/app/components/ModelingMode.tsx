import { Suspense } from 'react';
import Scene3DAdvanced from './Scene3DAdvanced';
import Toolbar from './Toolbar';
import PropertiesPanel from './PropertiesPanel';
import { Upload, Image as ImageIcon, Box as BoxIcon } from 'lucide-react';

interface Model {
  id: string;
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  imageUrl?: string;
}

interface ModelingModeProps {
  models: Model[];
  selectedId: string | null;
  onSelectModel: (id: string) => void;
  onAddModel: (geometry: string) => void;
  onUpdateModel: (updates: Partial<Model>) => void;
  onDeleteModel: () => void;
  backgroundImage: string | null;
  onBackgroundChange: (url: string | null) => void;
}

export default function ModelingMode({
  models,
  selectedId,
  onSelectModel,
  onAddModel,
  onUpdateModel,
  onDeleteModel,
  backgroundImage,
  onBackgroundChange
}: ModelingModeProps) {
  const selectedModel = models.find(m => m.id === selectedId) || null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      const newModel = {
        id: `image-${Date.now()}`,
        geometry: 'plane',
        position: [0, 1, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: [2, 2, 1] as [number, number, number],
        color: '#ffffff',
        imageUrl
      };
      onAddModel(newModel.geometry);
      setTimeout(() => {
        onUpdateModel({ ...newModel });
      }, 100);
    };
    reader.readAsDataURL(file);
  };

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      onBackgroundChange(imageUrl);
    };
    reader.readAsDataURL(file);
  };

  const handle3DModelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    alert('3D model import coming soon! Supported formats: .obj, .fbx, .gltf');
  };

  return (
    <>
      <div className="flex-none">
        <Toolbar onAddModel={onAddModel} />
        <div className="bg-[#2a2a2a] border-b border-[#444] px-4 py-3 flex gap-3">
          <label className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg cursor-pointer transition-colors shadow-md">
            <ImageIcon size={18} />
            <span className="text-sm font-medium">Upload Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          <label className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg cursor-pointer transition-colors shadow-md">
            <BoxIcon size={18} />
            <span className="text-sm font-medium">Import 3D Model</span>
            <input
              type="file"
              accept=".obj,.fbx,.gltf,.glb"
              onChange={handle3DModelUpload}
              className="hidden"
            />
          </label>
          <label className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg cursor-pointer transition-colors shadow-md">
            <Upload size={18} />
            <span className="text-sm font-medium">Set Background</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleBackgroundUpload}
              className="hidden"
            />
          </label>
          {backgroundImage && (
            <button
              onClick={() => onBackgroundChange(null)}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors shadow-md"
            >
              Clear Background
            </button>
          )}
        </div>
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
        <PropertiesPanel
          model={selectedModel}
          onUpdate={onUpdateModel}
          onDelete={onDeleteModel}
        />
      </div>
    </>
  );
}
