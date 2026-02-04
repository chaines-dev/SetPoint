"use client";

import { useRef } from "react";
import { Environment, ContactShadows } from "@react-three/drei";

export function ConstructionSite() {
    return (
        <group>
            {/* Lighting Setup */}
            <ambientLight intensity={0.5} />
            <directionalLight
                castShadow
                position={[50, 80, 20]}
                intensity={1.5}
                shadow-mapSize={[2048, 2048]}
                shadow-bias={-0.0001}
            >
                <orthographicCamera attach="shadow-camera" args={[-50, 50, 50, -50]} />
            </directionalLight>

            <Environment preset="city" blur={0.8} background={false} />

            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
                <planeGeometry args={[200, 200]} />
                <meshStandardMaterial color="#e5e7eb" roughness={0.8} />
            </mesh>

            {/* Grid Details on Ground to look "Architectural" */}
            <gridHelper args={[200, 50, "#9ca3af", "#e5e7eb"]} position={[0, 0.01, 0]} />

            {/* Background Suggestion Building 1 */}
            <mesh position={[-30, 10, -20]} castShadow receiveShadow>
                <boxGeometry args={[15, 20, 15]} />
                <meshStandardMaterial color="#f3f4f6" />
            </mesh>

            {/* Background Suggestion Building 2 */}
            <mesh position={[30, 15, -30]} castShadow receiveShadow>
                <boxGeometry args={[20, 30, 20]} />
                <meshStandardMaterial color="#e5e7eb" />
            </mesh>

        </group>
    );
}
