import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

// Pure generation outside component to avoid react-hooks/purity errors
const generateSpherePositions = () => {
  const positions = new Float32Array(3000); // Generate 1000 points (x, y, z)
  for (let i = 0; i < 1000; i++) {
    // Generate random points on a sphere of radius 1.2 to 1.5
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 1.2 + Math.random() * 0.3;
    
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
};

const staticSpherePositions = generateSpherePositions();

const ParticleRing = () => {
  const ref = useRef();
  
  const sphere = useMemo(() => {
    return staticSpherePositions;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Slow constant drift rotation
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.075;
      
      // Gentle mouse interaction - slide slightly based on pointer
      const { x, y } = state.pointer;
      ref.current.position.x = (x * 0.15);
      ref.current.position.y = (y * 0.15);
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#38bdf8"
          size={0.008}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

const ThreeCanvas = () => {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full pointer-events-none transition-opacity duration-1000">
      {/* Deep overlay representing background */}
      <div className="absolute inset-0 bg-[#05070f] dark:bg-[#05070f] bg-opacity-90 dark:bg-opacity-95 transition-colors duration-500" />
      
      {/* Decorative glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <ParticleRing />
      </Canvas>
    </div>
  );
};

export default ThreeCanvas;
