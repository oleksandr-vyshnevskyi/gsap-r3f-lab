"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";

const MODEL_URL = "/models/car.glb";

function Car() {
  const { scene } = useGLTF(MODEL_URL);

  return <primitive object={scene} rotation={[0, -0.7, 0]} />;
}

useGLTF.preload(MODEL_URL);

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="-mx-6 aspect-[8/7] md:ml-0 md:-mr-18"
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
      </Canvas>
    </div>
  );
}