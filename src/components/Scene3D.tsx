import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, OrbitControls, PresentationControls, Instances, Instance, Stars } from '@react-three/drei';
import { useRef, useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';
import { cn } from '../lib/utils';

function SeedCloud({ count = 20 }: { count?: number }) {
  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      pos.push([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15
      ]);
    }
    return pos;
  }, [count]);

  return (
    <Instances>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshStandardMaterial color="#a3b18a" emissive="#a3b18a" emissiveIntensity={0.5} transparent opacity={0.4} />
      {positions.map((pos, i) => (
        <Float key={i} speed={1 + Math.random()} rotationIntensity={2} floatIntensity={1}>
          <Instance position={pos as any} />
        </Float>
      ))}
    </Instances>
  );
}

function WaterDroplet({ position, color }: { position: [number, number, number], color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y += Math.sin(state.clock.getElapsedTime() + position[0]) * 0.005;
  });

  return (
    <Float speed={3} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} position={position} args={[0.2, 32, 32]}>
        <MeshDistortMaterial
          color={color || "#dad7cd"}
          distort={0.8}
          speed={2}
          roughness={0}
          metalness={1}
          transparent
          opacity={0.4}
        />
      </Sphere>
    </Float>
  );
}

function BioElement({ activeSection }: { activeSection: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const isKits = activeSection === 'kits';
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    
    // Subtle reaction to scroll
    const scrollY = window.scrollY;
    const targetY = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.5 - (scrollY * 0.001);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <Sphere ref={meshRef} args={[1, 100, 200]} scale={1.8}>
        <MeshDistortMaterial
          color={isKits ? "#588157" : "#a3b18a"}
          attach="material"
          distort={0.5}
          speed={1}
          roughness={0.1}
          emissive={isKits ? "#344e41" : "#588157"}
          emissiveIntensity={0.2}
          metalness={0.9}
        />
      </Sphere>
    </Float>
  );
}

function BioPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]} rotation={[-0.2, 0, 0]}>
      <planeGeometry args={[30, 30, 64, 64]} />
      <MeshDistortMaterial
        color="#a3b18a"
        speed={0.5}
        distort={0.3}
        radius={1}
        wireframe
        opacity={0.03}
        transparent
      />
    </mesh>
  );
}

export function Scene3D({ activeSection }: { activeSection: string }) {
  const isLabs = activeSection === 'labs';
  const isKits = activeSection === 'kits';
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate opacity based on scroll (persistent nature feel)
  const bgOpacity = Math.max(0.6, 1.0 - (scrollY / 6000));

  return (
    <div className="fixed inset-0 -z-10 bg-[#2d3531]">
      {/* Sunlight Flare Effect */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none z-10" />
      
      {/* Immersive Lab Photography Layer - Max Visibility */}
      <motion.div 
        animate={{ 
          scale: [1.02, 1.06, 1.02],
        }}
        transition={{ 
          duration: 35, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute inset-0 bg-cover bg-center pointer-events-none transition-opacity duration-1000"
        style={{ 
          backgroundImage: 'url("input_file_1.png")',
          opacity: bgOpacity,
          filter: 'contrast(1.2) brightness(1.5) saturate(1.3)',
        }}
      />
      
      {/* Nature-Derived Pattern Overlay - Strong Texture */}
      <div className="absolute inset-0 leaf-pattern opacity-[0.2] pointer-events-none bg-gradient-to-b from-brand-primary/15 to-transparent" />
      
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]}>
        <fog attach="fog" args={['#2d3531', 5, 45]} />
        <ambientLight intensity={3} />
        <spotLight position={[15, 15, 15]} angle={0.5} penumbra={1} intensity={6} color="#dcedc8" />
        <pointLight position={[-15, -15, -15]} intensity={5} color="#e8f5e9" />
        
        <BioPlane />
        <SeedCloud count={isKits ? 120 : 80} />
        
        <WaterDroplet position={[4, 3, -1]} color="#a3b18a" />
        <WaterDroplet position={[-5, 2, -1]} color="#588157" />
        <WaterDroplet position={[-3, -4, 2]} color="#344e41" />
        <WaterDroplet position={[5, -2, -3]} color="#dcedc8" />
        <WaterDroplet position={[0, 4, -4]} />

        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <BioElement activeSection={activeSection} />
        </PresentationControls>
        
        <Stars radius={100} depth={50} count={isKits ? 2000 : 1000} factor={4} saturation={0} fade speed={1} />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000 pointer-events-none",
        isLabs ? "bg-brand-primary/10" : isKits ? "bg-brand-secondary/10" : "bg-transparent"
      )} />
    </div>
  );
}
