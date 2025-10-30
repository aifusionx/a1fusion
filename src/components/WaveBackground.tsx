import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTheme } from '../context/ThemeContext';
import * as THREE from 'three';

function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);
  const { theme } = useTheme();
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  const particleCount = useMemo(() => {
    const isMobile = window.innerWidth < 768;
    return isMobile ? 1000 : 2500;
  }, []);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 15;

      const colorIndex = Math.floor(Math.random() * 3);
      if (theme === 'dark') {
        colors[i3] = colorIndex === 0 ? 0.3 : 0.2;
        colors[i3 + 1] = colorIndex === 1 ? 0.6 : 0.5;
        colors[i3 + 2] = colorIndex === 2 ? 1.0 : 0.8;
      } else {
        colors[i3] = colorIndex === 0 ? 0.5 : 0.4;
        colors[i3 + 1] = colorIndex === 1 ? 0.7 : 0.6;
        colors[i3 + 2] = colorIndex === 2 ? 1.0 : 0.85;
      }

      sizes[i] = Math.random() * 2 + 0.5;
    }

    return { positions, colors, sizes };
  }, [particleCount, theme]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      targetMouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    if (!particlesRef.current || !particlesRef.current.geometry) return;

    const time = clock.getElapsedTime();
    const positions = particlesRef.current.geometry.attributes.position;
    const colors = particlesRef.current.geometry.attributes.color;

    mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
    mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const distance = Math.sqrt(x * x + y * y + z * z);
      const mouseDistance = Math.sqrt(
        Math.pow(x - mouseRef.current.x * 5, 2) + Math.pow(y - mouseRef.current.y * 5, 2)
      );

      const wave1 = Math.sin(x * 0.3 + time * 0.5) * 0.5;
      const wave2 = Math.cos(y * 0.3 + time * 0.3) * 0.5;
      const wave3 = Math.sin(distance * 0.2 + time) * 0.3;

      const mouseEffect = Math.max(0, 1 - mouseDistance * 0.15);
      const newZ = z + (wave1 + wave2 + wave3) * 0.05 + mouseEffect * 0.5;

      positions.setZ(i, newZ);

      const colorShift = Math.sin(time * 0.5 + i * 0.01) * 0.5 + 0.5;
      if (theme === 'dark') {
        colors.setX(i, 0.2 + colorShift * 0.2);
        colors.setY(i, 0.5 + colorShift * 0.3);
        colors.setZ(i, 0.8 + colorShift * 0.2);
      } else {
        colors.setX(i, 0.4 + colorShift * 0.2);
        colors.setY(i, 0.6 + colorShift * 0.25);
        colors.setZ(i, 0.9 + colorShift * 0.1);
      }
    }

    positions.needsUpdate = true;
    colors.needsUpdate = true;

    particlesRef.current.rotation.y = time * 0.05;
    particlesRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { theme } = useTheme();

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.15;
    meshRef.current.position.y = Math.sin(time * 0.5) * 0.5;
  });

  const color = theme === 'dark' ? '#60a5fa' : '#3b82f6';

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

function Camera() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    camera.position.x = Math.sin(time * 0.1) * 0.5;
    camera.position.y = Math.cos(time * 0.15) * 0.3;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function Scene() {
  const { theme } = useTheme();

  return (
    <>
      <color attach="background" args={[theme === 'dark' ? '#000000' : '#ffffff']} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.6} color={theme === 'dark' ? '#60a5fa' : '#3b82f6'} />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color={theme === 'dark' ? '#93c5fd' : '#60a5fa'} />
      <Camera />
      <ParticleField />
      <FloatingGeometry />
    </>
  );
}

export default function WaveBackground() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) {
    return null;
  }

  const isMobile = window.innerWidth < 768;
  const dpr = isMobile ? [0.5, 1] : [1, 2];

  return (
    <div className={`absolute inset-0 transition-opacity duration-2000 ${isVisible ? 'opacity-60' : 'opacity-0'}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        dpr={dpr}
        style={{ pointerEvents: 'none', width: '100%', height: '100%' }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
          premultipliedAlpha: true
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
