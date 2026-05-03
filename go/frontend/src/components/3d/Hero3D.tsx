"use client";
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Environment } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere() {
  const sphereRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={sphereRef} scale={1.5}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function FloatingShapes() {
  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={2}>
      <mesh position={[-3, 2, -2]} scale={0.8}>
        <torusGeometry args={[1, 0.3, 16, 100]} />
        <meshStandardMaterial color="#06b6d4" roughness={0.1} metalness={0.5} />
      </mesh>
      <mesh position={[3, -2, -1]} scale={0.6}>
        <octahedronGeometry args={[1]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} wireframe />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-[-1] opacity-60">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#06b6d4" />
        <AnimatedSphere />
        <FloatingShapes />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
