"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function ModularUnit({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    opacity = 1,
    scale = 1,
}: {
    position?: [number, number, number];
    rotation?: [number, number, number];
    opacity?: number;
    scale?: number;
}) {
    // Architectural Materials
    const wallMaterial = useMemo(() => new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.2,
        metalness: 0.1,
        transparent: opacity < 1,
        opacity: opacity,
    }), [opacity]);

    const frameMaterial = useMemo(() => new THREE.MeshStandardMaterial({
        color: "#1f2937", // Gray-800
        roughness: 0.5,
        metalness: 0.8,
        transparent: opacity < 1,
        opacity: opacity,
    }), [opacity]);

    const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
        color: "#a5f3fc", // Cyan-200
        metalness: 0.9,
        roughness: 0.0,
        transmission: 0.6, // Glass effect
        thickness: 0.5,
        transparent: true,
        opacity: 0.7 * opacity,
    }), [opacity]);

    return (
        <group position={position} rotation={rotation} scale={scale}>
            {/* Main Structure Frame */}
            <mesh position={[0, 1.5, 0]} castShadow receiveShadow material={wallMaterial}>
                {/* 3m wide, 3m high, 6m long module */}
                <boxGeometry args={[3, 3, 6]} />
            </mesh>

            {/* Steel Frame Exoskeleton Details */}
            {/* Top Frame */}
            <mesh position={[0, 2.95, 0]} receiveShadow material={frameMaterial}>
                <boxGeometry args={[3.05, 0.1, 6.05]} />
            </mesh>
            {/* Bottom Frame */}
            <mesh position={[0, 0.05, 0]} receiveShadow material={frameMaterial}>
                <boxGeometry args={[3.05, 0.1, 6.05]} />
            </mesh>

            {/* Large Window on Side */}
            <mesh position={[1.51, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} material={glassMaterial}>
                <planeGeometry args={[4, 2]} />
            </mesh>

            {/* Window Frame */}
            <mesh position={[1.52, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} material={frameMaterial}>
                <ringGeometry args={[2, 2.1, 4]} /> {/* Simplistic frame */}
            </mesh>

            {/* Interior hint (Floor) */}
            <mesh position={[0, 0.2, 0]} receiveShadow>
                <boxGeometry args={[2.8, 0.1, 5.8]} />
                <meshStandardMaterial color="#d1d5db" />
            </mesh>
        </group>
    );
}
