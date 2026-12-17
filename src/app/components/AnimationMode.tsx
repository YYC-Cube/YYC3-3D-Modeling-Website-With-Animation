import { Suspense } from 'react';
import Scene3DAdvanced from './Scene3DAdvanced';
import RiggingPanel, { Bone } from './RiggingPanel';
import AdvancedTimeline, { Keyframe } from './AdvancedTimeline';

interface Model {
  id: string;
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  imageUrl?: string;
}

interface AnimationModeProps {
  models: Model[];
  selectedId: string | null;
  onSelectModel: (id: string) => void;
  bones: Bone[];
  selectedBoneId: string | null;
  onSelectBone: (id: string | null) => void;
  onAddBone: () => void;
  onDeleteBone: (id: string) => void;
  onUpdateBone: (id: string, updates: Partial<Bone>) => void;
  onAutoRig: () => void;
  selectedModelForRig: Model | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  currentFrame: number;
  totalFrames: number;
  onFrameChange: (frame: number) => void;
  fps: number;
  onFpsChange: (fps: number) => void;
  keyframes: Keyframe[];
  onAddKeyframe: () => void;
  onDeleteKeyframe: (id: string) => void;
  onGoToKeyframe: (frame: number) => void;
  backgroundImage: string | null;
}

export default function AnimationMode({
  models,
  selectedId,
  onSelectModel,
  bones,
  selectedBoneId,
  onSelectBone,
  onAddBone,
  onDeleteBone,
  onUpdateBone,
  onAutoRig,
  isPlaying,
  onPlayPause,
  onReset,
  currentFrame,
  totalFrames,
  onFrameChange,
  fps,
  onFpsChange,
  keyframes,
  onAddKeyframe,
  onDeleteKeyframe,
  onGoToKeyframe,
  backgroundImage,
  selectedModelForRig
}: AnimationModeProps) {
  return (
    <>
      <div className="flex-none bg-[#2a2a2a] border-b border-[#444] px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Rigging & Animation</h3>
            <p className="text-sm text-gray-400 mt-1">
              {selectedModelForRig
                ? `Selected model for rigging: ${selectedModelForRig.geometry}`
                : 'Select a model to create a rig'}
            </p>
          </div>
          {selectedModelForRig && bones.length === 0 && (
            <button
              onClick={onAutoRig}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg font-medium transition-all shadow-lg"
            >
              🦴 Auto-Rig This Model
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
              bones={bones}
              selectedBoneId={selectedBoneId}
              onSelectBone={onSelectBone}
              showBones={true}
              backgroundImage={backgroundImage}
            />
          </Suspense>
        </div>
        <RiggingPanel
          bones={bones}
          selectedBoneId={selectedBoneId}
          onSelectBone={onSelectBone}
          onAddBone={onAddBone}
          onDeleteBone={onDeleteBone}
          onUpdateBone={onUpdateBone}
          onAutoRig={onAutoRig}
        />
      </div>

      <AdvancedTimeline
        isPlaying={isPlaying}
        onPlayPause={onPlayPause}
        onReset={onReset}
        currentFrame={currentFrame}
        totalFrames={totalFrames}
        onFrameChange={onFrameChange}
        fps={fps}
        onFpsChange={onFpsChange}
        keyframes={keyframes}
        onAddKeyframe={onAddKeyframe}
        onDeleteKeyframe={onDeleteKeyframe}
        onGoToKeyframe={onGoToKeyframe}
      />
    </>
  );
}
