"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

export function Crane({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    progress,
    children,
}: {
    position?: [number, number, number];
    rotation?: [number, number, number];
    scale?: number;
    progress?: number;
    children?: React.ReactNode;
}) {
    const groupRef = useRef<THREE.Group>(null);
    const cabRef = useRef<THREE.Group>(null);
    const trolleyRef = useRef<THREE.Mesh>(null);
    const hookRef = useRef<THREE.Group>(null);
    const cableRef = useRef<THREE.Mesh>(null);

    // Safety check for scroll context from Drei
    const scrollData = useScroll();

    useFrame(() => {
        if (!cabRef.current || !trolleyRef.current || !hookRef.current || !cableRef.current) return;

        // Use passed progress OR scroll offset (0 to 1) to drive animation
        // If scrollData is undefined (e.g. testing without ScrollControls), fallback to 0
        const t = progress !== undefined ? progress : (scrollData ? scrollData.offset : 0);

        // --- Crane Animation Logic ---

        // 1. Cab Rotation (0 -> 180 degrees approx)
        // Rotate smoothly as we scroll
        const limitedT = Math.min(1, Math.max(0, t));
        const rotationAngle = limitedT * Math.PI * 0.75; // Rotate 135 degrees
        cabRef.current.rotation.y = rotationAngle;

        // 2. Trolley Movement (Move out, convert, move back)
        // Phase 1 (0-0.3): Trolley moves out to pick up
        // Phase 2 (0.3-0.7): Trolley stays or adjusts
        // Phase 3 (0.7-1.0): Trolley moves to place

        let trolleyPos = 5; // Default inner position

        if (t < 0.3) {
            // Move out
            trolleyPos = 5 + (t / 0.3) * 15; // 5 -> 20
        } else if (t < 0.7) {
            // Stay out (carrying)
            trolleyPos = 20;
        } else {
            // Move in (placing)
            const p = (t - 0.7) / 0.3;
            trolleyPos = 20 - (p * 10); // 20 -> 10
        }

        trolleyRef.current.position.x = trolleyPos;

        // 3. Cable/Hook Hoisting
        let cableLen = 5;

        if (t < 0.15) {
            // High up
            cableLen = 5;
        } else if (t < 0.3) {
            // Drop to Pick Up
            const p = (t - 0.15) / 0.15;
            cableLen = 5 + Math.sin(p * Math.PI) * 15; // Dip down
            // Actually we want it to go down and stay down for a sec? 
            // calculated pick up: at t=0.3 trolley is at 20. 
            cableLen = 5 + (p * 15); // 5 -> 20
        } else if (t < 0.45) {
            // Lift Up
            const p = (t - 0.3) / 0.15;
            cableLen = 20 - (p * 15); // 20 -> 5
        } else if (t < 0.7) {
            // Stay High while rotating
            cableLen = 5;
        } else if (t < 0.85) {
            // Drop to place
            const p = (t - 0.7) / 0.15;
            cableLen = 5 + (p * 12); // 5 -> 17
        } else {
            // Retract
            const p = (t - 0.85) / 0.15;
            cableLen = 17 - (p * 12);
        }

        // Apply cable length
        cableRef.current.scale.y = cableLen;
        cableRef.current.position.y = -cableLen / 2;

        // Move hook
        hookRef.current.position.x = trolleyRef.current.position.x;
        hookRef.current.position.y = trolleyRef.current.position.y - cableLen;

    });

    const towerColor = "#FCD34D"; // Industrial Yellow/Orange or distinct crane color? User asked for "construction" but premium. 
    // Let's stick to "Architectural" -> White, Grey, Dark Grey.
    const steelColor = "#333333";
    const concreteColor = "#555555";

    return (
        <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
            {/* BASE */}
            <mesh position={[0, 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[4, 4, 4]} />
                <meshStandardMaterial color={concreteColor} roughness={0.9} />
            </mesh>

            {/* TOWER (MAST) */}
            <mesh position={[0, 22, 0]} castShadow receiveShadow>
                <boxGeometry args={[2, 40, 2]} />
                {/* Used a simple box for now, but could be a truss texture later */}
                <meshStandardMaterial color={steelColor} metalness={0.6} roughness={0.4} />
            </mesh>

            {/* ROTATING CAB ASSEMBLY */}
            <group ref={cabRef} position={[0, 42, 0]}>
                {/* Turntable/Cab */}
                <mesh position={[0, 1, 0]} castShadow>
                    <cylinderGeometry args={[1.5, 1.5, 2]} />
                    <meshStandardMaterial color="#222" />
                </mesh>
                <mesh position={[2, 2, 0]} castShadow>
                    <boxGeometry args={[3, 3, 2]} />
                    <meshStandardMaterial color="#999" opacity={0.3} transparent /> {/* Glass Cab */}
                </mesh>

                {/* JIB (Front Arm) */}
                <mesh position={[12, 1, 0]} castShadow>
                    <boxGeometry args={[24, 1.5, 1.5]} />
                    <meshStandardMaterial color={steelColor} />
                </mesh>

                {/* COUNTER-JIB (Back Arm) */}
                <mesh position={[-6, 1, 0]} castShadow>
                    <boxGeometry args={[12, 1.5, 1.5]} />
                    <meshStandardMaterial color={steelColor} />
                </mesh>

                {/* COUNTERWEIGHTS */}
                <mesh position={[-10, 0, 0]} castShadow>
                    <boxGeometry args={[4, 2, 3]} />
                    <meshStandardMaterial color="#777" />
                </mesh>

                {/* TROLLEY */}
                <group position={[0, 0, 0]}> {/* Local origin to Jib */}
                    <mesh ref={trolleyRef} position={[5, 0, 0]} castShadow>
                        <boxGeometry args={[1.5, 1, 1.5]} />
                        <meshStandardMaterial color="#111" />

                        {/* CABLE */}
                        <mesh ref={cableRef} position={[0, -2.5, 0]}>
                            <cylinderGeometry args={[0.05, 0.05, 1]} />
                            <meshStandardMaterial color="#111" />
                        </mesh>
                    </mesh>

                    {/* HOOK */}
                    <group ref={hookRef} position={[5, -5, 0]}>
                        <mesh castShadow>
                            <boxGeometry args={[0.8, 0.2, 0.8]} />
                            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
                        </mesh>
                        {/* Hook shape detail */}
                        <mesh position={[0, -0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
                            <torusGeometry args={[0.3, 0.05, 16, 100, Math.PI]} />
                            <meshStandardMaterial color="#333" />
                        </mesh>

                        {/* Attached Load */}
                        <group position={[0, -1.0, 0]}>
                            {children}
                        </group>
                    </group>
                </group>
            </group>
        </group>
    );
}
