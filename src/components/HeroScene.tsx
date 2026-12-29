"use client";

import { Suspense, useRef } from "react";
import type { Group } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const MODEL_URL = "/models/car.glb";

function Car() {
  const { scene } = useGLTF(MODEL_URL);
  const car = useRef<Group>(null);
  const spinning = useRef(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      if (!car.current) return;

      spinning.current = true;
      gsap.from(car.current.position, {
        x: 6,
        duration: 1.6,
        ease: "power3.out",
      });

      return () => {
        spinning.current = false;
      };
    });
  });

  useFrame((_, delta) => {
    if (!car.current || !spinning.current) return;

    car.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={car} rotation={[0, -0.7, 0]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
     className="-mx-6 aspect-[8/7] cursor-grab active:cursor-grabbing md:ml-0 md:-mr-18 [&_*]:touch-pan-y!"
    >
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 1.9, 8.6], fov: 32 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <Suspense fallback={null}>
          <group position={[0, -0.6, 0]}>
            <Car />
            <ContactShadows scale={9} blur={2.2} far={2} opacity={0.55} />
          </group>
          <Environment resolution={256}>
            <Lightformer
              intensity={3}
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[8, 3, 1]}
            />
            <Lightformer
              intensity={2}
              position={[-5, 2, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 2, 1]}
            />
            <Lightformer
              intensity={2}
              position={[5, 2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 2, 1]}
            />
          </Environment>
        </Suspense>
        <OrbitControls
  enableZoom={false}
  enablePan={false}
  minPolarAngle={Math.PI / 3}
  maxPolarAngle={Math.PI / 2.1}
/>
      </Canvas>
    </div>
  );
}