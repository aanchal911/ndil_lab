import { Canvas, useFrame } from '@react-three/fiber';
import { PresentationControls, Float, MeshDistortMaterial, Cone, Box, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

interface Lab3DModelProps {
  type: 'urban' | 'mobile';
}

function UrbanModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
  });

  return (
    <group ref={groupRef}>
      <Box args={[1.5, 2, 1.5]} position={[0, 0, 0]}>
        <meshStandardMaterial wireframe color="#a3b18a" transparent opacity={0.3} />
      </Box>
      <Box args={[1.2, 1.8, 1.2]}>
        <MeshDistortMaterial color="#588157" distort={0.2} speed={2} roughness={0} metalness={0.8} />
      </Box>
      <Sphere args={[0.5, 32, 32]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#a3b18a" emissive="#a3b18a" emissiveIntensity={0.5} />
      </Sphere>
    </group>
  );
}

function MobileModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = -state.clock.getElapsedTime() * 0.3;
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.1;
  });

  return (
    <group ref={groupRef}>
      <Cone args={[1, 2, 8]} rotation={[Math.PI, 0, 0]}>
        <meshStandardMaterial wireframe color="#111413" transparent opacity={0.2} />
      </Cone>
      <Sphere args={[0.8, 32, 32]}>
        <MeshDistortMaterial color="#000" distort={0.5} speed={3} roughness={0} metalness={1} />
      </Sphere>
      {[0, 1, 2].map((i) => (
        <Sphere key={i} args={[0.2, 16, 16]} position={[Math.cos(i * 2) * 1.2, -0.5, Math.sin(i * 2) * 1.2]}>
          <meshStandardMaterial color="#111413" />
        </Sphere>
      ))}
    </group>
  );
}

export function Lab3DModel({ type }: Lab3DModelProps) {
  return (
    <div className="w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        
        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0.3, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            {type === 'urban' ? <UrbanModel /> : <MobileModel />}
          </Float>
        </PresentationControls>
      </Canvas>
    </div>
  );
}
