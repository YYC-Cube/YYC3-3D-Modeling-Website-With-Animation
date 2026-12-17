import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, GizmoHelper, GizmoViewport } from '@react-three/drei';
import * as THREE from 'three';

interface Model3DProps {
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  id: string;
  isSelected: boolean;
  onClick: () => void;
  animationProgress: number;
  animation?: {
    startPosition: [number, number, number];
    endPosition: [number, number, number];
    startRotation: [number, number, number];
    endRotation: [number, number, number];
  };
}

function Model3D({ geometry, position, rotation, scale, color, isSelected, onClick, animationProgress, animation }: Model3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current && animation) {
      const t = animationProgress;
      meshRef.current.position.set(
        THREE.MathUtils.lerp(animation.startPosition[0], animation.endPosition[0], t),
        THREE.MathUtils.lerp(animation.startPosition[1], animation.endPosition[1], t),
        THREE.MathUtils.lerp(animation.startPosition[2], animation.endPosition[2], t)
      );
      meshRef.current.rotation.set(
        THREE.MathUtils.lerp(animation.startRotation[0], animation.endRotation[0], t),
        THREE.MathUtils.lerp(animation.startRotation[1], animation.endRotation[1], t),
        THREE.MathUtils.lerp(animation.startRotation[2], animation.endRotation[2], t)
      );
    }
  });

  const geometryElement = () => {
    switch (geometry) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'sphere':
        return <sphereGeometry args={[0.5, 32, 32]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
      case 'cone':
        return <coneGeometry args={[0.5, 1, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.5, 0.2, 16, 100]} />;
      case 'plane':
        return <planeGeometry args={[1, 1]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {geometryElement()}
      <meshStandardMaterial
        color={color}
        metalness={0.3}
        roughness={0.4}
        emissive={isSelected ? '#444444' : '#000000'}
      />
    </mesh>
  );
}

interface Scene3DProps {
  models: Array<{
    id: string;
    geometry: string;
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
    color: string;
    animation?: {
      startPosition: [number, number, number];
      endPosition: [number, number, number];
      startRotation: [number, number, number];
      endRotation: [number, number, number];
    };
  }>;
  selectedId: string | null;
  onSelectModel: (id: string) => void;
  animationProgress: number;
}

export default function Scene3D({ models, selectedId, onSelectModel, animationProgress }: Scene3DProps) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        style={{ width: '100%', height: '100%', background: '#1a1a1a' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        {models.map((model) => (
          <Model3D
            key={model.id}
            {...model}
            isSelected={model.id === selectedId}
            onClick={() => onSelectModel(model.id)}
            animationProgress={animationProgress}
          />
        ))}

        <gridHelper args={[20, 20, '#444444', '#222222']} />

        <OrbitControls makeDefault />

        <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport
            axisColors={['#ff0000', '#00ff00', '#0000ff']}
            labelColor="white"
          />
        </GizmoHelper>
      </Canvas>
    </div>
  );
}
