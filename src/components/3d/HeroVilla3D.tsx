import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

function LuxuryVillaModel({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Base slow vertical-axis rotation + mouse-influenced tilt & position
      const targetRotY = t * 0.14 + pointer.current.x * 0.35;
      const targetRotX = 0.08 + pointer.current.y * 0.14;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 3.5);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 3.5);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, pointer.current.x * 0.22, delta * 3);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.35}>
        {/* Main Architectural Plinth / Terrace Deck */}
        <RoundedBox args={[4.2, 0.22, 3.0]} radius={0.04} position={[0, -0.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#e6e1d6" roughness={0.65} metalness={0.05} />
        </RoundedBox>

        {/* Champagne Gold Plinth Trim */}
        <RoundedBox args={[4.26, 0.05, 3.06]} radius={0.02} position={[0, -0.4, 0]}>
          <meshStandardMaterial color="#D7B98E" roughness={0.35} metalness={0.45} />
        </RoundedBox>

        {/* Infinity Pool */}
        <mesh position={[-1.05, -0.37, 0.85]} receiveShadow>
          <boxGeometry args={[1.65, 0.06, 0.95]} />
          <meshStandardMaterial color="#4f8b9c" roughness={0.08} metalness={0.35} />
        </mesh>

        {/* Ground Floor Stone Core */}
        <RoundedBox args={[2.5, 0.95, 1.9]} radius={0.03} position={[0.5, 0.08, -0.25]} castShadow receiveShadow>
          <meshStandardMaterial color="#F7F6F2" roughness={0.55} />
        </RoundedBox>

        {/* Ground Floor Warm Interior Glow Box */}
        <mesh position={[0.25, 0.06, 0.15]}>
          <boxGeometry args={[1.85, 0.72, 1.2]} />
          <meshStandardMaterial
            color="#ffdfb0"
            emissive="#f5b962"
            emissiveIntensity={0.55}
            roughness={0.3}
          />
        </mesh>

        {/* Ground Floor Glass Facade */}
        <mesh position={[0.25, 0.08, 0.76]}>
          <boxGeometry args={[2.0, 0.78, 0.04]} />
          <meshPhysicalMaterial
            color="#8bb3bd"
            roughness={0.08}
            metalness={0.1}
            transmission={0.55}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Structural Timber Louvers / Columns */}
        {[-0.65, -0.15, 0.35, 0.85].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 0.08, 0.8]} castShadow>
            <boxGeometry args={[0.05, 0.82, 0.07]} />
            <meshStandardMaterial color="#8c6239" roughness={0.6} />
          </mesh>
        ))}

        {/* Cantilevered Upper Floor Volume */}
        <RoundedBox args={[2.95, 0.86, 1.85]} radius={0.03} position={[-0.25, 1.0, -0.1]} castShadow receiveShadow>
          <meshStandardMaterial color="#1f3a46" roughness={0.4} metalness={0.15} />
        </RoundedBox>

        {/* Upper Floor Glass Balcony & Window */}
        <mesh position={[-0.35, 1.0, 0.84]}>
          <boxGeometry args={[2.25, 0.62, 0.04]} />
          <meshStandardMaterial color="#9fc5cf" roughness={0.1} metalness={0.3} transparent opacity={0.78} />
        </mesh>

        {/* Upper Floor Warm Interior Accent */}
        <mesh position={[-0.35, 0.98, 0.78]}>
          <boxGeometry args={[1.95, 0.48, 0.04]} />
          <meshStandardMaterial color="#ffe4bd" emissive="#e5a952" emissiveIntensity={0.45} />
        </mesh>

        {/* Cantilevered Roof Slab with Overhang */}
        <RoundedBox args={[3.3, 0.1, 2.2]} radius={0.03} position={[-0.2, 1.48, -0.05]} castShadow>
          <meshStandardMaterial color="#D7B98E" roughness={0.35} metalness={0.35} />
        </RoundedBox>

        {/* Rooftop Pergola Louvers */}
        {[-1.2, -0.8, -0.4, 0, 0.4, 0.8].map((xPos, idx) => (
          <mesh key={`perg-${idx}`} position={[xPos, 1.56, 0.1]} castShadow>
            <boxGeometry args={[0.06, 0.05, 1.65]} />
            <meshStandardMaterial color="#142B35" roughness={0.5} />
          </mesh>
        ))}

        {/* Architectural Courtyard Trees / Planters */}
        {[
          [-1.55, -0.25, -0.85],
          [1.65, -0.25, 0.95],
        ].map(([x, y, z], idx) => (
          <group key={`tree-${idx}`} position={[x, y, z]}>
            <mesh position={[0, -0.05, 0]}>
              <cylinderGeometry args={[0.16, 0.18, 0.2, 12]} />
              <meshStandardMaterial color="#5c4b3b" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.28, 0]} castShadow>
              <icosahedronGeometry args={[0.3, 1]} />
              <meshStandardMaterial color="#5c8274" roughness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Floating Minimalist Geometric Frame */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]} position={[0, 0.35, 0]}>
          <torusGeometry args={[2.65, 0.014, 12, 72]} />
          <meshStandardMaterial color="#D7B98E" roughness={0.3} metalness={0.7} transparent opacity={0.45} />
        </mesh>
      </Float>

      <ContactShadows position={[0, -1.05, 0]} opacity={0.45} scale={8} blur={2.4} far={3} />
    </group>
  );
}

export function HeroVilla3D() {
  const pointer = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointer.current = { x: 0, y: 0 };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[340px] sm:h-[400px] lg:h-[440px] w-full select-none"
    >
      {/* Subtle radial glow behind 3D villa */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[#D7B98E]/15 blur-3xl"
      />

      {reducedMotion ? (
        <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/15 bg-[#1a3440]">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80"
            alt="Luxury Architectural Villa"
            className="h-full w-full object-cover opacity-90"
          />
        </div>
      ) : (
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-xs text-white/70">
              Loading 3D Architectural Villa...
            </div>
          }
        >
          <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{ position: [4.6, 2.3, 5.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.75} />
            <directionalLight
              position={[6, 8, 5]}
              intensity={1.6}
              color="#fff4e0"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-5, 4, -4]} intensity={0.55} color="#77968B" />
            <pointLight position={[0.4, 0.2, 1.4]} intensity={1.2} color="#ffcf87" distance={4} />
            <LuxuryVillaModel pointer={pointer} />
          </Canvas>
        </Suspense>
      )}

      {/* Floating Property Info Labels */}
      <div className="pointer-events-none absolute top-3 left-2 sm:left-4 rounded-2xl border border-white/20 bg-[#142B35]/85 px-3.5 py-2 text-white shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#D7B98E]">
          <Sparkles className="h-3 w-3" /> Interactive 3D Villa
        </div>
        <p className="text-xs font-medium mt-0.5">Move cursor to orbit &amp; tilt</p>
      </div>

      <Link
        to="/property/prop-blr-01"
        className="group absolute bottom-3 right-2 sm:right-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/95 px-4 py-2.5 text-[#142B35] shadow-2xl backdrop-blur-md hover:bg-white transition-all"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77968B]">
            4 BHK Courtyard Villa &bull; Demo
          </p>
          <p className="font-display text-sm font-bold">Indiranagar, Bengaluru &bull; ₹6.2 Cr</p>
          <p className="flex items-center gap-1 text-[11px] text-[#263B43]/70">
            <MapPin className="h-3 w-3 text-[#D7B98E]" /> 3,400 sq.ft.
          </p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#142B35] text-[#D7B98E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </div>
  );
}
