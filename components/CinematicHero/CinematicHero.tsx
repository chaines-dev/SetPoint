"use client";

import { PerspectiveCamera, Html } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Suspense, useRef, useState } from "react";
import { Crane } from "./Crane";
import { ModularUnit } from "./ModularUnit";
import { ConstructionSite } from "./ConstructionSite";
import { useScroll, useMotionValueEvent } from "framer-motion";

function SceneContent({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
    const [phase, setPhase] = useState("waiting"); // waiting, lifting, placed
    const [t, setT] = useState(0);

    // Track scroll for logic
    useFrame(() => {
        const currentT = progressRef.current;
        setT(currentT); // Local state for phase switching (ok for low freq) 

        // Phase switching
        if (currentT < 0.3) {
            setPhase("waiting");
        } else if (currentT < 0.85) {
            setPhase("lifting");
        } else {
            setPhase("placed");
        }
    });

    // Calculate overlay opacity
    // Fade out in first 20%
    const overlayOpacity = Math.max(0, 1 - (t * 5));

    return (
        <group>
            <Html fullscreen style={{ pointerEvents: 'none' }} zIndexRange={[100, 0]}>
                <HeroOverlay opacity={overlayOpacity} />
            </Html>

            <ConstructionSite />

            {/* The Crane acts as the anchor */}
            <Crane position={[0, 0, 0]} rotation={[0, -Math.PI / 4, 0]} progress={t}>
                {/* 
                  The Active Module is attached to the Crane's Hook.
                  Visible only during the 'lifting' phase.
                  We adjust its local position to hang correctly.
                */}
                <group visible={phase === "lifting"}>
                    {/* Rotate 90deg to align with hook if needed, and hang down */}
                    <ModularUnit position={[0, -2, 0]} rotation={[0, Math.PI / 2, 0]} />
                </group>
            </Crane>

            {/* Waiting Module (On the Ground/Truck) */}
            <group visible={phase === "waiting"}>
                <ModularUnit position={[15, 0, 15]} rotation={[0, Math.PI / 4, 0]} />
            </group>

            {/* Placed Module (On the Building) */}
            <group visible={phase === "placed"}>
                {/* 
                   Target Building Center: [5, 1.5, -5]
                */}
                <ModularUnit position={[5, 1.5, -5]} rotation={[0, 0, 0]} />
            </group>

            {/* Camera Movement */}
            <SceneCamera progress={t} />
        </group>
    );
}

function SceneCamera({ progress }: { progress: number }) {
    const cameraRef = useRef<THREE.PerspectiveCamera>(null);

    useFrame((state) => {
        if (!cameraRef.current) return;

        // Gentle Camera Push
        // Start: [20, 10, 20] looking at [0, 5, 0]
        // End: [15, 12, 15] looking at [0, 5, 0]

        const startPos = new THREE.Vector3(30, 25, 30);
        const endPos = new THREE.Vector3(25, 20, 25);

        cameraRef.current.position.lerpVectors(startPos, endPos, progress);

        // Always look at center
        cameraRef.current.lookAt(0, 10, 0);
        cameraRef.current.updateProjectionMatrix();
    });

    return <PerspectiveCamera ref={cameraRef} makeDefault fov={35} position={[30, 25, 30]} />;
}


export function CinematicHero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // We use a ref to pass data into the Canvas without re-rendering the whole Canvas tree on every scroll event
    const progressRef = useRef(0);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        progressRef.current = latest;
    });

    return (
        <section ref={containerRef} className="h-[400vh] relative bg-white">
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                <Canvas
                    shadows
                    dpr={[1, 2]}
                    gl={{
                        antialias: true,
                        toneMapping: THREE.ACESFilmicToneMapping,
                        outputColorSpace: THREE.SRGBColorSpace,
                        alpha: true
                    }}
                >
                    <Suspense fallback={null}>
                        <SceneContent progressRef={progressRef} />
                    </Suspense>
                </Canvas>
            </div>

            {/* Scroll Indicator or overlay bits could go here */}
        </section>
    );
}

function HeroOverlay({ opacity }: { opacity: number }) {
    return (
        <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none flex items-center justify-center transition-opacity duration-100"
            style={{ opacity: opacity }}
        >
            <div className="text-center">
                <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter mb-2">
                    MODWORKS
                </h1>
                <p className="text-xl text-gray-500 font-light tracking-widest uppercase">
                    Precision Field Operations
                </p>
            </div>
        </div>
    );
}
