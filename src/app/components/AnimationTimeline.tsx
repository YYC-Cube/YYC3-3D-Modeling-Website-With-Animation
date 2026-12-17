import { useState } from 'react';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';

interface AnimationTimelineProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  progress: number;
  onProgressChange: (progress: number) => void;
  duration: number;
  onDurationChange: (duration: number) => void;
  selectedModelId: string | null;
  onAddKeyframe: () => void;
}

export default function AnimationTimeline({
  isPlaying,
  onPlayPause,
  onReset,
  progress,
  onProgressChange,
  duration,
  onDurationChange,
  selectedModelId,
  onAddKeyframe
}: AnimationTimelineProps) {
  return (
    <div className="h-32 bg-[#2a2a2a] border-t border-[#444] p-4">
      <div className="flex items-center gap-4 mb-3">
        <h3 className="text-sm font-semibold text-white">Animation Timeline</h3>
        <div className="flex gap-2">
          <button
            onClick={onPlayPause}
            className="p-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            onClick={onReset}
            className="p-2 bg-[#3a3a3a] hover:bg-[#4a4a4a] text-white rounded transition-colors"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={onAddKeyframe}
            disabled={!selectedModelId}
            className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded transition-colors"
            title="Add Keyframe (Current Position)"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <label className="text-xs text-gray-400">Duration:</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => onDurationChange(Math.max(1, parseFloat(e.target.value) || 1))}
            className="w-16 bg-[#3a3a3a] px-2 py-1 rounded text-sm text-white text-right"
            min="1"
            step="0.5"
          />
          <span className="text-xs text-gray-400">sec</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 w-12">{(progress * duration).toFixed(1)}s</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={progress}
          onChange={(e) => onProgressChange(parseFloat(e.target.value))}
          className="flex-1 h-2 bg-[#3a3a3a] rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${progress * 100}%, #3a3a3a ${progress * 100}%, #3a3a3a 100%)`
          }}
        />
        <span className="text-xs text-gray-400 w-12 text-right">{duration.toFixed(1)}s</span>
      </div>
    </div>
  );
}
