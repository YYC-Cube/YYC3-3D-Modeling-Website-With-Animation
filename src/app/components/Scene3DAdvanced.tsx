import { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, GizmoHelper, GizmoViewport } from '@react-three/drei';
import * as THREE from 'three';
import { Bone as BoneType } from './RiggingPanel';

interface Model3DProps {
  geometry: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  id: string;
  isSelected: boolean;
  onClick: () => void;
  imageUrl?: string;
}

function Model3D({ geometry, position, rotation, scale, color, isSelected, onClick, imageUrl }: Model3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (imageUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(imageUrl, (loadedTexture) => {
        setTexture(loadedTexture);
      });
    } else {
      setTexture(null);
    }
  }, [imageUrl]);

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
      {texture ? (
        <meshStandardMaterial
          map={texture}
          metalness={0.1}
          roughness={0.8}
          emissive={isSelected ? '#444444' : '#000000'}
        />
      ) : (
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.4}
          emissive={isSelected ? '#444444' : '#000000'}
        />
      )}
    </mesh>
  );
}

function BoneLine({ start, end, color }: { start: [number, number, number], end: [number, number, number], color: string }) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  return (
    <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, linewidth: 2 }))} />
  );
}

function BoneVisual({ bone, isSelected, onClick, children }: {
  bone: BoneType;
  isSelected: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}) {
  const color = isSelected ? '#00ffff' : '#ffaa00';

  return (
    <group position={bone.position} rotation={bone.rotation}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>

      <BoneLine
        start={[0, 0, 0]}
        end={[0, bone.length, 0]}
        color={color}
      />

      <mesh position={[0, bone.length, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>

      {children}
    </group>
  );
}

interface Scene3DAdvancedProps {
  models: Array<{
    id: string;
    geometry: string;
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
    color: string;
    imageUrl?: string;
  }>;
  selectedId: string | null;
  onSelectModel: (id: string) => void;
  bones: BoneType[];
  selectedBoneId: string | null;
  onSelectBone: (id: string) => void;
  showBones: boolean;
  backgroundImage: string | null;
}

export default function Scene3DAdvanced({
  models,
  selectedId,
  onSelectModel,
  bones,
  selectedBoneId,
  onSelectBone,
  showBones,
  backgroundImage
}: Scene3DAdvancedProps) {
  const renderBoneHierarchy = (bone: BoneType) => {
    const childBones = bones.filter(b => b.parentId === bone.id);

    return (
      <BoneVisual
        key={bone.id}
        bone={bone}
        isSelected={bone.id === selectedBoneId}
        onClick={() => onSelectBone(bone.id)}
      >
        {childBones.map(childBone => renderBoneHierarchy(childBone))}
      </BoneVisual>
    );
  };

  const rootBones = bones.filter(b => b.parentId === null);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {backgroundImage && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.3,
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
      )}
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        style={{ width: '100%', height: '100%', background: backgroundImage ? 'transparent' : '#1a1a1a' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, 5, -5]} intensity={0.3} />
        <pointLight position={[0, 5, 0]} intensity={0.5} />

        {models.map((model) => (
          <Model3D
            key={model.id}
            {...model}
            isSelected={model.id === selectedId}
            onClick={() => onSelectModel(model.id)}
          />
        ))}

        {showBones && rootBones.map(bone => renderBoneHierarchy(bone))}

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
