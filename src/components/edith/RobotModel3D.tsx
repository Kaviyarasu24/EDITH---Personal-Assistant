import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';
import gsap from 'gsap';

function RobotModel() {
  const modelRef = useRef<THREE.Group>(null);
  const gltf = useLoader(GLTFLoader, '/robot_playground.glb');
  const clockRef = useRef(0);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const [targetScale, setTargetScale] = useState(1);

  useEffect(() => {
    if (modelRef.current && gltf) {
      // Center the model
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const center = box.getCenter(new THREE.Vector3());
      gltf.scene.position.sub(center);

      // Scale the model
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 3 / maxDim;
      setTargetScale(scale);

      // Enable shadows
      gltf.scene.traverse((node) => {
        if ((node as THREE.Mesh).isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });

      // Setup animations if any exist
      if (gltf.animations && gltf.animations.length > 0) {
        mixerRef.current = new THREE.AnimationMixer(gltf.scene);
        gltf.animations.forEach((clip) => {
          const action = mixerRef.current!.clipAction(clip);
          action.play();
        });
      }

      // Animate entrance with GSAP
      gltf.scene.scale.set(0, 0, 0);
      gsap.to(gltf.scene.scale, {
        x: scale,
        y: scale,
        z: scale,
        duration: 1.5,
        ease: "back.out(1.7)"
      });
    }
  }, [gltf]);

  useFrame((state, delta) => {
    if (modelRef.current) {
      clockRef.current += delta;
      
      // Update mixer for model animations
      if (mixerRef.current) {
        mixerRef.current.update(delta);
      }
      
      // Gentle floating animation
      modelRef.current.rotation.y += 0.003;
      modelRef.current.position.y = Math.sin(clockRef.current * 0.5) * 0.1;
    }
  });

  return (
    <group ref={modelRef}>
      <primitive object={gltf.scene} />
    </group>
  );
}

function Lights() {
  const pointLight1Ref = useRef<THREE.PointLight>(null);
  const pointLight2Ref = useRef<THREE.PointLight>(null);
  const clockRef = useRef(0);

  useFrame((state, delta) => {
    clockRef.current += delta;
    
    if (pointLight1Ref.current) {
      pointLight1Ref.current.position.x = Math.sin(clockRef.current * 0.7) * 3;
      pointLight1Ref.current.position.z = Math.cos(clockRef.current * 0.7) * 3;
    }
    
    if (pointLight2Ref.current) {
      pointLight2Ref.current.position.x = Math.cos(clockRef.current * 0.5) * 3;
      pointLight2Ref.current.position.z = Math.sin(clockRef.current * 0.5) * 3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} color="#ffffff" />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.5}
        color="#8b5cf6"
        castShadow
      />
      <directionalLight
        position={[-5, 3, -5]}
        intensity={0.8}
        color="#ec4899"
      />
      <directionalLight
        position={[0, -5, -5]}
        intensity={0.6}
        color="#3b82f6"
      />
      <pointLight
        ref={pointLight1Ref}
        position={[3, 2, 3]}
        intensity={1}
        distance={10}
        color="#8b5cf6"
      />
      <pointLight
        ref={pointLight2Ref}
        position={[-3, 2, -3]}
        intensity={1}
        distance={10}
        color="#ec4899"
      />
    </>
  );
}

export function RobotModel3D() {
  return (
    <div style={{ width: 450, height: 450 }}>
      <Canvas
        shadows
        gl={{
          antialias: true,
          alpha: true,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={75} />
        <Lights />
        <RobotModel />
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          target={[0, 0, 0]}
          minDistance={2}
          maxDistance={10}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
