// @ts-nocheck
import React, { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ==========================================
// HELPER SHAPES (Untouched)
// ==========================================
const createBitcoinShape = () => {
  const shape = new THREE.Shape();
  shape.moveTo(-0.4, -1.2); shape.lineTo(-0.4, 1.2); shape.lineTo(0.2, 1.2);  
  shape.bezierCurveTo(1.0, 1.2, 1.0, 0.1, 0.2, 0.1); shape.lineTo(-0.1, 0.1); 
  shape.lineTo(0.3, 0.1); shape.bezierCurveTo(1.2, 0.1, 1.2, -1.2, 0.3, -1.2); shape.lineTo(-0.4, -1.2);
  const topHole = new THREE.Path(); topHole.moveTo(-0.1, 0.9); topHole.lineTo(0.2, 0.9); topHole.bezierCurveTo(0.6, 0.9, 0.6, 0.4, 0.2, 0.4); topHole.lineTo(-0.1, 0.4); shape.holes.push(topHole);
  const bottomHole = new THREE.Path(); bottomHole.moveTo(-0.1, -0.2); bottomHole.lineTo(0.3, -0.2); bottomHole.bezierCurveTo(0.8, -0.2, 0.8, -0.9, 0.3, -0.9); bottomHole.lineTo(-0.1, -0.9); shape.holes.push(bottomHole);
  return shape;
};

const createSolanaBar = () => {
  const shape = new THREE.Shape(); const width = 1.2; const height = 0.25; const slant = 0.25;
  shape.moveTo(slant, height); shape.lineTo(width + slant, height); shape.lineTo(width, 0); shape.lineTo(0, 0);
  return shape;
};

// ==========================================
// 1. BITCOIN COMPONENT (Increased Hover Intensity)
// ==========================================
const BitcoinStyleCoin: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ridgeRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState(false);

  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#FFD700", metalness: 1.0, roughness: 0.2, emissive: "#B8860B", emissiveIntensity: 0.1, envMapIntensity: 1.0,
  }), []);
  const matteGoldMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FFC300", metalness: 0.8, roughness: 0.6 }), []);
  const whiteEnamelMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.3, metalness: 0.1 }), []);
  const bitcoinGeometry = useMemo(() => new THREE.ExtrudeGeometry(createBitcoinShape(), { depth: 0.4, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }), []);

  useEffect(() => {
    if (ridgeRef.current) {
      const tempObj = new THREE.Object3D();
      for (let i = 0; i < 40; i++) {
        const angle = (i / 40) * Math.PI * 2; const radius = 2.02;
        tempObj.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        tempObj.rotation.set(0, -angle, 0); tempObj.updateMatrix();
        ridgeRef.current.setMatrixAt(i, tempObj.matrix);
      }
      ridgeRef.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    return () => {
      goldMaterial.dispose();
      matteGoldMaterial.dispose();
      whiteEnamelMaterial.dispose();
      bitcoinGeometry.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [goldMaterial, matteGoldMaterial, whiteEnamelMaterial, bitcoinGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      // Float
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        Math.sin(state.clock.elapsedTime) * 0.2,
        6,
        dt
      );

      // Rotation Logic
      if (hovered) {
        const targetRotX = (Math.PI / 2) + (state.pointer.y * 1.5);
        const targetRotY = state.pointer.x * 1.5;

        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 6, dt);
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 6, dt);
      } else {
        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, Math.PI / 2 + 0.2, 3, dt);
        groupRef.current.rotation.y += dt * 0.3;
      }
    }
  });

  return (
    <group 
      ref={groupRef} 
      scale={[1.3, 1.3, 1.3]} 
      rotation={[Math.PI / 2 + 0.2, 0, 0]}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
    >
      <mesh rotation={[0, 0, 0]}><cylinderGeometry args={[5, 5, 2, 16]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <mesh material={goldMaterial}><cylinderGeometry args={[2, 2, 0.35, 48]} /></mesh>
      <instancedMesh ref={ridgeRef} args={[null, null, 40]} material={goldMaterial}><boxGeometry args={[0.15, 0.4, 0.08]} /></instancedMesh>
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}><torusGeometry args={[1.8, 0.15, 16, 64]} /></mesh>
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}><torusGeometry args={[1.8, 0.15, 16, 64]} /></mesh>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={matteGoldMaterial}><circleGeometry args={[1.8, 48]} /></mesh>
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} material={matteGoldMaterial}><circleGeometry args={[1.8, 48]} /></mesh>
      <group rotation={[Math.PI/2, Math.PI, 0]} position={[0.1, 0.2, 0]}><mesh geometry={bitcoinGeometry} material={whiteEnamelMaterial} scale={0.85} /></group>
      <group rotation={[Math.PI/2, 0, 0]} position={[-0.1, -0.2, 0]}><mesh geometry={bitcoinGeometry} material={whiteEnamelMaterial} scale={0.85} /></group>
    </group>
  );
};

// ==========================================
// 2. SOLANA COMPONENT (Increased Hover Intensity)
// ==========================================
const SolanaStyleCoin: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ridgeRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState(false);

  const chromeMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E0E0E0", metalness: 1.0, roughness: 0.2, envMapIntensity: 1.5 }), []);
  const darkMatteMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#18181B", metalness: 0.5, roughness: 0.7 }), []);
  const solGreenMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#14F195", emissive: "#14F195", emissiveIntensity: 0.6, roughness: 0.2, metalness: 0.1 }), []);
  const solPurpleMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9945FF", emissive: "#9945FF", emissiveIntensity: 0.6, roughness: 0.2, metalness: 0.1 }), []);
  const barGeometry = useMemo(() => new THREE.ExtrudeGeometry(createSolanaBar(), { depth: 0.2, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 }), []);

  useEffect(() => {
    if (ridgeRef.current) {
      const tempObj = new THREE.Object3D();
      for (let i = 0; i < 40; i++) {
        const angle = (i / 40) * Math.PI * 2; const radius = 2.02;
        tempObj.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        tempObj.rotation.set(0, -angle, 0); tempObj.updateMatrix();
        ridgeRef.current.setMatrixAt(i, tempObj.matrix);
      }
      ridgeRef.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    return () => {
      chromeMaterial.dispose();
      darkMatteMaterial.dispose();
      solGreenMaterial.dispose();
      solPurpleMaterial.dispose();
      barGeometry.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [chromeMaterial, darkMatteMaterial, solGreenMaterial, solPurpleMaterial, barGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      // Float
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        Math.sin(state.clock.elapsedTime + 2) * 0.2,
        6,
        dt
      );

      // Rotation Logic
      if (hovered) {
        const targetRotX = (Math.PI / 2) + (state.pointer.y * 1.5);
        const targetRotY = state.pointer.x * 1.5;

        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 6, dt);
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 6, dt);
      } else {
        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, Math.PI / 2 + 0.2, 3, dt);
        groupRef.current.rotation.y += dt * 0.3;
      }
    }
  });

  return (
    <group 
      ref={groupRef} 
      scale={[1.3, 1.3, 1.3]} 
      rotation={[Math.PI / 2 + 0.2, 0, 0]}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
    >
      <mesh rotation={[0, 0, 0]}><cylinderGeometry args={[5, 5, 2, 16]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <mesh material={chromeMaterial}><cylinderGeometry args={[2, 2, 0.35, 48]} /></mesh>
      <instancedMesh ref={ridgeRef} args={[null, null, 40]} material={chromeMaterial}><boxGeometry args={[0.15, 0.4, 0.08]} /></instancedMesh>
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={chromeMaterial}><torusGeometry args={[1.8, 0.15, 16, 64]} /></mesh>
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={chromeMaterial}><torusGeometry args={[1.8, 0.15, 16, 64]} /></mesh>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMatteMaterial}><circleGeometry args={[1.8, 48]} /></mesh>
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} material={darkMatteMaterial}><circleGeometry args={[1.8, 48]} /></mesh>
      <group rotation={[-Math.PI/2, 0, 0]} position={[0, 0.2, 0]} scale={0.9}>
        <mesh position={[-0.6, 0.5, 0]} material={solGreenMaterial} geometry={barGeometry} />
        <mesh position={[0.7, 0.05, 0]} scale={[-1, 1, 1]} material={solPurpleMaterial} geometry={barGeometry} />
        <mesh position={[-0.6, -0.4, 0]} material={solPurpleMaterial} geometry={barGeometry} />
        <group position={[0, 0, -0.4]} rotation={[0, Math.PI, 0]}>
             <mesh position={[-0.6, 0.5, 0]} material={solGreenMaterial} geometry={barGeometry} />
             <mesh position={[0.7, 0.05, 0]} scale={[-1, 1, 1]} material={solPurpleMaterial} geometry={barGeometry} />
             <mesh position={[-0.6, -0.4, 0]} material={solPurpleMaterial} geometry={barGeometry} />
        </group>
      </group>
    </group>
  );
};

// ==========================================
// 3. EXPORTED COMPONENT
// ==========================================
const HeroCoins: React.FC = () => {
  return (
    <>
      {/* 1. BITCOIN */}
      <group position={[-14, 5.5, -20]}> 
        <BitcoinStyleCoin /> 
      </group>

      {/* 2. SOLANA */}
      <group position={[18, -4, -22]}>
        <SolanaStyleCoin />
      </group>
    </>
  );
};

export default HeroCoins;