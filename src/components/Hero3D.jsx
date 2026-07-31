import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import './Hero3D.css';

// Procedural Pavé Diamonds component - optimized
const PaveDiamonds = ({ count, radius, zOffset, arcSize, size, skipCenterRadius, material, geometry, prongMaterial, prongGeometry }) => {
    const items = useMemo(() => {
        const d = [];
        const step = arcSize / (count - 1);
        const startAngle = -arcSize / 2;

        for (let i = 0; i < count; i++) {
            const angle = startAngle + i * step;
            const x = Math.sin(angle) * radius;
            if (skipCenterRadius && Math.abs(x) < skipCenterRadius) continue;
            const y = Math.cos(angle) * radius;

            d.push(
                <group key={i} position={[x, y, zOffset]}>
                    <mesh material={material} geometry={geometry} />
                    <mesh position={[size * 0.7, size * 0.7, 0]} material={prongMaterial} geometry={prongGeometry} />
                    <mesh position={[-size * 0.7, size * 0.7, 0]} material={prongMaterial} geometry={prongGeometry} />
                </group>
            );
        }
        return d;
    }, [count, radius, zOffset, arcSize, size, skipCenterRadius, material, geometry, prongMaterial, prongGeometry]);

    return <group>{items}</group>;
};

const DiamondRing = () => {
    const group = useRef();

    // High-end materials and geometries - memoized for safety
    const { 
        diamondMat, goldMat, 
        bandGeo, baseGeo, centerDiamondGeo, coneGeo, octaGeo, sphereGeo, accentGeo 
    } = useMemo(() => {
        const d = new THREE.MeshPhysicalMaterial({
            color: '#ffffff',
            transmission: 1,
            opacity: 1,
            metalness: 0,
            roughness: 0,
            ior: 2.6,
            thickness: 1.0,
            specularIntensity: 2,
            clearcoat: 1,
            flatShading: true
        });

        const g = new THREE.MeshStandardMaterial({
            color: '#e6c86e',
            metalness: 1,
            roughness: 0.1,
            envMapIntensity: 2.5
        });

        return {
            diamondMat: d,
            goldMat: g,
            bandGeo: new THREE.TorusGeometry(1.5, 0.12, 32, 128),
            baseGeo: new THREE.CylinderGeometry(0.25, 0.1, 0.2, 32),
            centerDiamondGeo: new THREE.IcosahedronGeometry(0.45, 1),
            coneGeo: new THREE.ConeGeometry(0.45, 0.3, 16),
            octaGeo: new THREE.OctahedronGeometry(0.07, 1),
            sphereGeo: new THREE.SphereGeometry(0.02, 8, 8),
            accentGeo: new THREE.CapsuleGeometry(0.04, 0.5, 16, 16)
        };
    }, []);

    useFrame((state, delta) => {
        if (group.current) {
            group.current.rotation.y += delta * 0.15;
            // Slightly reduced oscillation for more stable shadow
            group.current.position.y = (Math.sin(state.clock.elapsedTime * 0.6) * 0.04) - 0.3;
        }
    });

    return (
        <group ref={group} scale={[0.42, 0.42, 0.42]} position={[0, -0.3, 0.5]}>
            <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.2}>
                
                {/* --- Top Band --- */}
                <group>
                    <mesh material={goldMat} geometry={bandGeo} castShadow receiveShadow />
                    <mesh position={[0, 1.48, 0]} material={goldMat} geometry={baseGeo} castShadow />
                    <mesh position={[0, 1.7, 0]} material={diamondMat} geometry={centerDiamondGeo} castShadow />
                    <mesh position={[0, 1.4, 0]} material={diamondMat} geometry={coneGeo} rotation={[Math.PI, 0, 0]} castShadow />
                    <PaveDiamonds 
                        count={24} radius={1.52} zOffset={0.09} arcSize={Math.PI * 0.7} size={0.07} 
                        skipCenterRadius={0.5} material={diamondMat} geometry={octaGeo} 
                        prongMaterial={goldMat} prongGeometry={sphereGeo}
                    />
                </group>

                {/* --- Bottom Band --- */}
                <group position={[0, -0.35, 0.15]} rotation={[-0.05, 0, 0]}>
                    <mesh material={goldMat} geometry={bandGeo} castShadow receiveShadow />
                    <mesh position={[0, 1.49, 0]} material={goldMat} geometry={baseGeo} castShadow />
                    <mesh position={[0, 1.65, 0]} material={diamondMat} geometry={centerDiamondGeo} castShadow />
                    <PaveDiamonds 
                        count={22} radius={1.52} zOffset={0.09} arcSize={Math.PI * 0.8} size={0.06} 
                        skipCenterRadius={0.35} material={diamondMat} geometry={octaGeo} 
                        prongMaterial={goldMat} prongGeometry={sphereGeo}
                    />
                </group>

                {/* --- Accents --- */}
                <mesh position={[-0.6, 1.25, 0.05]} rotation={[0, 0, 0.6]} material={goldMat} geometry={accentGeo} castShadow />
                <mesh position={[0.6, 1.25, 0.05]} rotation={[0, 0, -0.6]} material={goldMat} geometry={accentGeo} castShadow />

            </Float>
        </group>
    );
};

const Hero3D = () => {
    return (
        <section className="hero-section">
            <div className="hero-text-overlay container">
                <div className="hero-content">
                    <div className="hero-eyebrow">
                        <span className="eyebrow-line"></span>
                        <span>Exquisite Collection</span>
                        <span className="eyebrow-line"></span>
                    </div>
                    <h1 className="hero-title">
                        <span className="text-highlight">Radiance</span> <br /> In Every Detail
                    </h1>
                    <p className="hero-subtitle">
                        Experience the perfect blend of timeless elegance and handcrafted masterpieces.
                    </p>
                    <div className="hero-cta-group">
                        <button className="hero-btn-primary">Shop The Collection</button>
                        <button className="hero-btn-outline">Our Heritage</button>
                    </div>
                </div>
            </div>

            <div className="canvas-wrapper">
                <Suspense fallback={null}>
                    <Canvas 
                        shadows 
                        gl={{ 
                            antialias: true,
                            powerPreference: "high-performance",
                            alpha: true 
                        }} 
                        camera={{ position: [0, 1, 6], fov: 42 }}
                        onCreated={({ gl }) => {
                            gl.shadowMap.enabled = true;
                            gl.shadowMap.type = THREE.PCFShadowMap;
                        }}
                    >
                        <Environment preset="city" />
                        <ambientLight intensity={0.6} />
                        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1.2} castShadow />

                        <DiamondRing />
                        
                        {/* Shadow moved closer to the ring (y: -1.4) and darkened for visibility */}
                        <ContactShadows 
                            position={[0, -1.4, 0]} 
                            opacity={0.6} 
                            scale={8} 
                            blur={2} 
                            far={3} 
                        />
                    </Canvas>
                </Suspense>
            </div>
        </section>
    );
};

export default Hero3D;
