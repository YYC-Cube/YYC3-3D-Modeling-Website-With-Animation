import { useState, useEffect } from 'react';
import ModelingMode from './components/ModelingMode';
import SculptingMode from './components/SculptingMode';
import AnimationMode from './components/AnimationMode';
import { Bone } from './components/RiggingPanel';
import { Keyframe } from './components/AdvancedTimeline';
import { Box, Sparkles, Film } from 'lucide-react';

interface Model {
  id: string;
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  imageUrl?: string;
}

export default function App() {
  const [activeMode, setActiveMode] = useState<'modeling' | 'sculpting' | 'animation'>('modeling');
  const [models, setModels] = useState<Model[]>([
    {
      id: 'demo-1',
      geometry: 'sphere',
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: '#3b82f6',
    }
  ]);
  const [selectedId, setSelectedId] = useState<string | null>('demo-1');
  const [activeTool, setActiveTool] = useState('move');
  const [brushSize, setBrushSize] = useState(0.5);
  const [brushStrength, setBrushStrength] = useState(0.5);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  const [bones, setBones] = useState<Bone[]>([]);
  const [selectedBoneId, setSelectedBoneId] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [totalFrames, setTotalFrames] = useState(120);
  const [fps, setFps] = useState(30);
  const [keyframes, setKeyframes] = useState<Keyframe[]>([]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        const next = prev + 1;
        return next >= totalFrames ? 0 : next;
      });
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [isPlaying, fps, totalFrames]);

  useEffect(() => {
    if (activeMode !== 'animation' || keyframes.length === 0) return;

    const relevantKeyframes = keyframes
      .filter(kf => kf.frame <= currentFrame)
      .sort((a, b) => b.frame - a.frame);

    const currentKf = relevantKeyframes.find(kf => kf.frame === currentFrame);
    const previousKf = relevantKeyframes.find(kf => kf.frame < currentFrame);
    const nextKf = keyframes
      .filter(kf => kf.frame > currentFrame)
      .sort((a, b) => a.frame - b.frame)[0];

    if (currentKf) {
      if (currentKf.type === 'model') {
        setModels(prev => prev.map(m => m.id === currentKf.targetId ? { ...m, ...currentKf.data } : m));
      } else if (currentKf.type === 'bone') {
        setBones(prev => prev.map(b => b.id === currentKf.targetId ? { ...b, ...currentKf.data } : b));
      }
    } else if (previousKf && nextKf && previousKf.targetId === nextKf.targetId) {
      const t = (currentFrame - previousKf.frame) / (nextKf.frame - previousKf.frame);

      if (previousKf.type === 'model' && nextKf.type === 'model') {
        setModels(prev => prev.map(m => {
          if (m.id !== previousKf.targetId) return m;

          return {
            ...m,
            position: [
              previousKf.data.position[0] + (nextKf.data.position[0] - previousKf.data.position[0]) * t,
              previousKf.data.position[1] + (nextKf.data.position[1] - previousKf.data.position[1]) * t,
              previousKf.data.position[2] + (nextKf.data.position[2] - previousKf.data.position[2]) * t,
            ],
            rotation: [
              previousKf.data.rotation[0] + (nextKf.data.rotation[0] - previousKf.data.rotation[0]) * t,
              previousKf.data.rotation[1] + (nextKf.data.rotation[1] - previousKf.data.rotation[1]) * t,
              previousKf.data.rotation[2] + (nextKf.data.rotation[2] - previousKf.data.rotation[2]) * t,
            ],
            scale: [
              previousKf.data.scale[0] + (nextKf.data.scale[0] - previousKf.data.scale[0]) * t,
              previousKf.data.scale[1] + (nextKf.data.scale[1] - previousKf.data.scale[1]) * t,
              previousKf.data.scale[2] + (nextKf.data.scale[2] - previousKf.data.scale[2]) * t,
            ]
          };
        }));
      }
    }
  }, [currentFrame, keyframes, activeMode]);

  const handleAddModel = (geometry: string) => {
    const newModel: Model = {
      id: `model-${Date.now()}`,
      geometry,
      position: [0, 0.5, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    };
    setModels([...models, newModel]);
    setSelectedId(newModel.id);
  };

  const handleUpdateModel = (updates: Partial<Model>) => {
    if (!selectedId) return;
    setModels(models.map(m => m.id === selectedId ? { ...m, ...updates } : m));
  };

  const handleDeleteModel = () => {
    if (!selectedId) return;
    setModels(models.filter(m => m.id !== selectedId));
    setSelectedId(null);
  };

  const handleAddBone = () => {
    const newBone: Bone = {
      id: `bone-${Date.now()}`,
      name: `Bone ${bones.length + 1}`,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      length: 1,
      parentId: selectedBoneId,
      children: []
    };

    if (selectedBoneId) {
      setBones(bones.map(b =>
        b.id === selectedBoneId
          ? { ...b, children: [...b.children, newBone.id] }
          : b
      ));
    }

    setBones([...bones, newBone]);
    setSelectedBoneId(newBone.id);
  };

  const handleDeleteBone = (id: string) => {
    const boneToDelete = bones.find(b => b.id === id);
    if (!boneToDelete) return;

    const childBoneIds = new Set<string>([id]);
    const findChildren = (boneId: string) => {
      bones.filter(b => b.parentId === boneId).forEach(child => {
        childBoneIds.add(child.id);
        findChildren(child.id);
      });
    };
    findChildren(id);

    setBones(bones.filter(b => !childBoneIds.has(b.id)));
    if (selectedBoneId && childBoneIds.has(selectedBoneId)) {
      setSelectedBoneId(null);
    }
  };

  const handleUpdateBone = (id: string, updates: Partial<Bone>) => {
    setBones(bones.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const handleAutoRig = () => {
    if (!selectedId) return;

    const model = models.find(m => m.id === selectedId);
    if (!model) return;

    // Calculate model dimensions to fit the rig
    const modelHeight = model.scale[1] * 2;
    const modelWidth = model.scale[0] * 2;
    const baseY = model.position[1] - (modelHeight / 2);
    const centerX = model.position[0];
    const centerZ = model.position[2];

    // Scale factors based on model size
    const heightScale = modelHeight / 3;
    const widthScale = modelWidth / 2;
    const spine: Bone = {
      id: 'spine',
      name: 'Spine',
      position: [centerX, baseY, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.5,
      parentId: null,
      children: ['chest', 'hip']
    };

    const chest: Bone = {
      id: 'chest',
      name: 'Chest',
      position: [centerX, baseY + modelHeight * 0.5, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.27,
      parentId: 'spine',
      children: ['neck', 'left-shoulder', 'right-shoulder']
    };

    const neck: Bone = {
      id: 'neck',
      name: 'Neck',
      position: [centerX, baseY + modelHeight * 0.77, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.1,
      parentId: 'chest',
      children: ['head']
    };

    const head: Bone = {
      id: 'head',
      name: 'Head',
      position: [centerX, baseY + modelHeight * 0.87, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.13,
      parentId: 'neck',
      children: []
    };

    const leftShoulder: Bone = {
      id: 'left-shoulder',
      name: 'Left Shoulder',
      position: [centerX - widthScale * 0.25, baseY + modelHeight * 0.73, centerZ],
      rotation: [0, 0, Math.PI / 2],
      length: widthScale * 0.4,
      parentId: 'chest',
      children: ['left-arm']
    };

    const leftArm: Bone = {
      id: 'left-arm',
      name: 'Left Arm',
      position: [centerX - widthScale * 0.65, baseY + modelHeight * 0.73, centerZ],
      rotation: [0, 0, Math.PI / 2],
      length: widthScale * 0.4,
      parentId: 'left-shoulder',
      children: []
    };

    const rightShoulder: Bone = {
      id: 'right-shoulder',
      name: 'Right Shoulder',
      position: [centerX + widthScale * 0.25, baseY + modelHeight * 0.73, centerZ],
      rotation: [0, 0, -Math.PI / 2],
      length: widthScale * 0.4,
      parentId: 'chest',
      children: ['right-arm']
    };

    const rightArm: Bone = {
      id: 'right-arm',
      name: 'Right Arm',
      position: [centerX + widthScale * 0.65, baseY + modelHeight * 0.73, centerZ],
      rotation: [0, 0, -Math.PI / 2],
      length: widthScale * 0.4,
      parentId: 'right-shoulder',
      children: []
    };

    const hip: Bone = {
      id: 'hip',
      name: 'Hip',
      position: [centerX, baseY - modelHeight * 0.07, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.17,
      parentId: 'spine',
      children: ['left-leg', 'right-leg']
    };

    const leftLeg: Bone = {
      id: 'left-leg',
      name: 'Left Leg',
      position: [centerX - widthScale * 0.15, baseY - modelHeight * 0.23, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.33,
      parentId: 'hip',
      children: []
    };

    const rightLeg: Bone = {
      id: 'right-leg',
      name: 'Right Leg',
      position: [centerX + widthScale * 0.15, baseY - modelHeight * 0.23, centerZ],
      rotation: [0, 0, 0],
      length: modelHeight * 0.33,
      parentId: 'hip',
      children: []
    };

    setBones([spine, chest, neck, head, leftShoulder, leftArm, rightShoulder, rightArm, hip, leftLeg, rightLeg]);
  };

  const handleAddKeyframe = () => {
    if (selectedId) {
      const model = models.find(m => m.id === selectedId);
      if (!model) return;

      const newKeyframe: Keyframe = {
        id: `kf-${Date.now()}`,
        frame: currentFrame,
        type: 'model',
        targetId: selectedId,
        data: {
          position: model.position,
          rotation: model.rotation,
          scale: model.scale
        }
      };
      setKeyframes([...keyframes, newKeyframe]);
    } else if (selectedBoneId) {
      const bone = bones.find(b => b.id === selectedBoneId);
      if (!bone) return;

      const newKeyframe: Keyframe = {
        id: `kf-${Date.now()}`,
        frame: currentFrame,
        type: 'bone',
        targetId: selectedBoneId,
        data: {
          position: bone.position,
          rotation: bone.rotation
        }
      };
      setKeyframes([...keyframes, newKeyframe]);
    }
  };

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a]">
      <div className="flex-none bg-[#222] border-b border-[#444] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Peak 3D Studio</h1>
          <p className="text-sm text-gray-400 mt-1">Create, sculpt, rig & animate in 3D</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setActiveMode('modeling')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all ${
              activeMode === 'modeling'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg scale-105'
                : 'bg-[#3a3a3a] text-gray-400 hover:bg-[#4a4a4a]'
            }`}
          >
            <Box size={20} />
            <span className="font-medium">Modeling</span>
          </button>
          <button
            onClick={() => setActiveMode('sculpting')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all ${
              activeMode === 'sculpting'
                ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg scale-105'
                : 'bg-[#3a3a3a] text-gray-400 hover:bg-[#4a4a4a]'
            }`}
          >
            <Sparkles size={20} />
            <span className="font-medium">Sculpting</span>
          </button>
          <button
            onClick={() => setActiveMode('animation')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all ${
              activeMode === 'animation'
                ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg scale-105'
                : 'bg-[#3a3a3a] text-gray-400 hover:bg-[#4a4a4a]'
            }`}
          >
            <Film size={20} />
            <span className="font-medium">Animation</span>
          </button>
        </div>
      </div>

      {activeMode === 'modeling' && (
        <ModelingMode
          models={models}
          selectedId={selectedId}
          onSelectModel={setSelectedId}
          onAddModel={handleAddModel}
          onUpdateModel={handleUpdateModel}
          onDeleteModel={handleDeleteModel}
          backgroundImage={backgroundImage}
          onBackgroundChange={setBackgroundImage}
        />
      )}

      {activeMode === 'sculpting' && (
        <SculptingMode
          models={models}
          selectedId={selectedId}
          onSelectModel={setSelectedId}
          onUpdateModel={handleUpdateModel}
          activeTool={activeTool}
          onToolChange={setActiveTool}
          brushSize={brushSize}
          onBrushSizeChange={setBrushSize}
          brushStrength={brushStrength}
          onBrushStrengthChange={setBrushStrength}
          backgroundImage={backgroundImage}
        />
      )}

      {activeMode === 'animation' && (
        <AnimationMode
          models={models}
          selectedId={selectedId}
          onSelectModel={setSelectedId}
          bones={bones}
          selectedBoneId={selectedBoneId}
          onSelectBone={setSelectedBoneId}
          onAddBone={handleAddBone}
          onDeleteBone={handleDeleteBone}
          onUpdateBone={handleUpdateBone}
          onAutoRig={handleAutoRig}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onReset={() => setCurrentFrame(0)}
          currentFrame={currentFrame}
          totalFrames={totalFrames}
          onFrameChange={setCurrentFrame}
          fps={fps}
          onFpsChange={setFps}
          keyframes={keyframes}
          onAddKeyframe={handleAddKeyframe}
          onDeleteKeyframe={(id) => setKeyframes(keyframes.filter(kf => kf.id !== id))}
          onGoToKeyframe={setCurrentFrame}
          backgroundImage={backgroundImage}
          selectedModelForRig={models.find(m => m.id === selectedId) || null}
        />
      )}
    </div>
  );
}