import { useState } from 'react';
import { Play, Pause, RotateCcw, Plus, SkipBack, SkipForward, Trash2 } from 'lucide-react';

export interface Keyframe {
  id: string;
  frame: number;
  data: any;
  type: 'model' | 'bone';
  targetId: string;
}

interface AdvancedTimelineProps {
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
}

export default function AdvancedTimeline({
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
  onGoToKeyframe
}: AdvancedTimelineProps) {
  return (
    <div className="h-40 bg-[#2a2a2a] border-t border-[#444] p-4">
      <div className="flex items-center gap-4 mb-3">
        <h3 className="text-sm font-semibold text-white">Animation Timeline</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onFrameChange(Math.max(0, currentFrame - 1))}
            className="p-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title="Previous Frame"
          >
            <SkipBack size={16} />
          </button>
          <button
            onClick={onPlayPause}
            className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            onClick={() => onFrameChange(Math.min(totalFrames - 1, currentFrame + 1))}
            className="p-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title="Next Frame"
          >
            <SkipForward size={16} />
          </button>
          <button
            onClick={onReset}
            className="p-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title="Reset to Frame 0"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={onAddKeyframe}
            className="p-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
            title="Insert Keyframe"
          >
            <Plus size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <label className="text-xs text-gray-400">FPS:</label>
          <input
            type="number"
            value={fps}
            onChange={(e) => onFpsChange(Math.max(1, Math.min(120, parseInt(e.target.value) || 30)))}
            className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-white text-right"
            min="1"
            max="120"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Frame:</span>
          <input
            type="number"
            value={currentFrame}
            onChange={(e) => onFrameChange(Math.max(0, Math.min(totalFrames - 1, parseInt(e.target.value) || 0)))}
            className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-white text-right"
            min="0"
            max={totalFrames - 1}
          />
          <span className="text-xs text-gray-400">/ {totalFrames - 1}</span>
        </div>
      </div>

      <div className="relative h-16 bg-[#1a1a1a] rounded overflow-hidden">
        <div className="absolute inset-0 flex">
          {Array.from({ length: Math.min(totalFrames, 100) }).map((_, i) => {
            const frameNumber = Math.floor(i * totalFrames / Math.min(totalFrames, 100));
            const hasKeyframe = keyframes.some(k => k.frame === frameNumber);
            const isCurrentFrame = frameNumber === currentFrame;

            return (
              <div
                key={i}
                className={`flex-1 border-r border-[#2a2a2a] relative cursor-pointer transition-colors ${
                  isCurrentFrame ? 'bg-blue-600/30' : 'hover:bg-[#2a2a2a]'
                }`}
                onClick={() => onFrameChange(frameNumber)}
              >
                {i % 5 === 0 && (
                  <span className="absolute top-1 left-1 text-[10px] text-gray-500">
                    {frameNumber}
                  </span>
                )}
                {hasKeyframe && (
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-red-500 pointer-events-none z-10"
          style={{ left: `${(currentFrame / (totalFrames - 1)) * 100}%` }}
        >
          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-red-500 rotate-45" />
        </div>
      </div>

      <div className="mt-2 flex gap-2 flex-wrap">
        {keyframes
          .sort((a, b) => a.frame - b.frame)
          .map((kf) => (
            <div
              key={kf.id}
              className="flex items-center gap-2 px-2 py-1 bg-[#3a3a3a] rounded text-xs cursor-pointer hover:bg-[#4a4a4a] transition-colors"
              onClick={() => onGoToKeyframe(kf.frame)}
            >
              <span className="text-yellow-500">●</span>
              <span className="text-white">Frame {kf.frame}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteKeyframe(kf.id);
                }}
                className="p-0.5 hover:bg-red-600 rounded transition-colors"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
