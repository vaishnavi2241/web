import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function ModernPavilion() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Base plinth */}
      <RoundedBox args={[3.4, 0.18, 2.4]} radius={0.04} position={[0, -0.1, 0]}>
        <meshStandardMaterial color="#D7B98E" roughness={0.5} metalness={0.15} />
      </RoundedBox>

      {/* Ground floor main volume */}
      <RoundedBox args={[2.6, 0.9, 1.8]} radius={0.03} position={[-0.15, 0.44, 0]}>
        <meshStandardMaterial color="#F7F6F2" roughness={0.6} />
      </RoundedBox>

      {/* Glass facade accent */}
      <mesh position={[0.55, 0.44, 0.91]}>
        <boxGeometry args={[1.1, 0.65, 0.04]} />
        <meshStandardMaterial color="#77968B" roughness={0.15} metalness={0.4} transparent opacity={0.8} />
      </mesh>

      {/* Cantilevered upper floor */}
      <RoundedBox args={[2.3, 0.8, 1.5]} radius={0.03} position={[0.35, 1.28, -0.05]}>
        <meshStandardMaterial color="#142B35" roughness={0.45} metalness={0.1} />
      </RoundedBox>

      {/* Upper terrace overhang */}
      <RoundedBox args={[2.5, 0.08, 1.7]} radius={0.02} position={[0.35, 1.72, -0.05]}>
        <meshStandardMaterial color="#D7B98E" roughness={0.4} metalness={0.2} />
      </RoundedBox>

      {/* Courtyard pool */}
      <mesh position={[-1.0, 0.0, 0.72]}>
        <boxGeometry args={[0.9, 0.04, 0.55]} />
        <meshStandardMaterial color="#77968B" roughness={0.1} metalness={0.3} />
      </mesh>
    </group>
  );
}

interface Architectural3DSceneProps {
  interactive?: boolean;
  className?: string;
  heightClass?: string;
}

export function Architectural3DScene({
  interactive = false,
  className = '',
  heightClass = 'h-[320px] sm:h-[380px]',
}: Architectural3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-[#142B35]/10 bg-[#142B35] ${heightClass} ${className}`}>
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
          alt="Architectural pavilion preview"
          className="h-full w-full object-cover opacity-85"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#142B35]">
          Static Architectural View (Reduced Motion)
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border border-[#142B35]/10 bg-gradient-to-br from-[#142B35] to-[#263B43] ${heightClass} ${className}`}
    >
      {isVisible ? (
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-xs text-white/70">
              Loading 3D Architectural Massing...
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [4.2, 2.6, 4.6], fov: 40 }}
            gl={{ antialias: true, powerPreference: 'low-power' }}
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[5, 8, 5]} intensity={1.2} color="#fff7ed" />
            <directionalLight position={[-4, 3, -3]} intensity={0.4} color="#D7B98E" />
            <ModernPavilion />
            <OrbitControls
              enablePan={false}
              enableZoom={interactive}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Canvas>
        </Suspense>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-white/60">
          3D Scene Paused Off-screen
        </div>
      )}
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#142B35] shadow-sm">
        Interactive 3D Architectural Massing • Drag to Orbit
      </div>
    </div>
  );
}
