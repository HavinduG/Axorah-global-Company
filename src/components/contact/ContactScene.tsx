"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const GravityWell = () => {
    const pointsRef = useRef<THREE.Points>(null);

    const count = 1200;
    const radius = 22;

    const [positions, scales, colors, baseAngles, baseRadii] = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const scales = new Float32Array(count);
        const colors = new Float32Array(count * 3);
        const baseAngles = new Float32Array(count);
        const baseRadii = new Float32Array(count);

        const colorWhite = new THREE.Color("#ffffff");
        const colorViolet = new THREE.Color("#8b5cf6");

        for (let i = 0; i < count; i++) {
            // Distribute stars in a spiral/vortex shape
            const angle = Math.random() * Math.PI * 2;
            const r = Math.pow(Math.random(), 1.5) * radius;
            const y = (Math.random() - 0.5) * 5;

            positions[i * 3] = Math.cos(angle) * r;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = Math.sin(angle) * r;

            baseAngles[i] = angle;
            baseRadii[i] = r;

            // Bokeh effect - scale based on distance and random
            scales[i] = Math.random() * 2 + 0.5;

            // Color: Center is more violet, edges are white
            const mixRatio = Math.max(0, 1 - (r / (radius * 0.4)));
            const finalColor = colorWhite.clone().lerp(colorViolet, mixRatio * 0.8);

            colors[i * 3] = finalColor.r;
            colors[i * 3 + 1] = finalColor.g;
            colors[i * 3 + 2] = finalColor.b;
        }

        return [positions, scales, colors, baseAngles, baseRadii];
    }, [count, radius]);

    const shaderMaterial = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector2(0, 0) }
            },
            vertexShader: `
                uniform float uTime;
                uniform vec2 uMouse;
                
                attribute vec3 color;
                attribute float scale;
                attribute float baseAngle;
                attribute float baseRadius;
                
                varying vec3 vColor;
                varying float vDistance;
                
                void main() {
                    vColor = color;
                    
                    // Orbit calculation - vortex effect
                    float speed = 0.8 / (baseRadius + 2.0);
                    float currentAngle = baseAngle - uTime * speed;
                    
                    vec3 pos = position;
                    pos.x = cos(currentAngle) * baseRadius;
                    pos.z = sin(currentAngle) * baseRadius;
                    
                    // Magnetic pull towards mouse
                    vec3 mousePos = vec3(uMouse.x * 25.0, -uMouse.y * 25.0, 0.0);
                    float distToMouse = distance(pos, mousePos);
                    
                    if (distToMouse < 10.0) {
                        float pull = (10.0 - distToMouse) * 0.08;
                        pos = mix(pos, mousePos, pull);
                    }
                    
                    // Vertical wave mapping
                    pos.y += sin(uTime * 0.3 + baseRadius) * 0.8;

                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    
                    // Bokeh depth of field concept
                    vDistance = -mvPosition.z;
                    gl_PointSize = scale * (200.0 / vDistance);
                    
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                varying float vDistance;
                
                void main() {
                    vec2 xy = gl_PointCoord.xy - vec2(0.5);
                    float ll = length(xy);
                    
                    if(ll > 0.5) discard;
                    
                    // Soft edges for bokeh blur effect
                    float blur = smoothstep(0.5, 0.1, ll);
                    
                    // Depth fade
                    float depthOpacity = smoothstep(35.0, 5.0, vDistance);
                    
                    gl_FragColor = vec4(vColor, blur * depthOpacity * 0.9);
                }
            `,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
    }, []);

    useFrame((state, delta) => {
        if (pointsRef.current) {
            const material = pointsRef.current.material as THREE.ShaderMaterial;
            material.uniforms.uTime.value += delta;

            // Smooth mouse mapping
            material.uniforms.uMouse.value.lerp(
                new THREE.Vector2(state.pointer.x, state.pointer.y),
                0.1
            );

            // Ambient camera tilt
            state.camera.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 3 + 6;
            state.camera.position.x = Math.cos(state.clock.elapsedTime * 0.1) * 2;
            state.camera.lookAt(0, 0, 0);
        }
    });

    return (
        <points ref={pointsRef} material={shaderMaterial}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
                <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
                <bufferAttribute attach="attributes-baseAngle" args={[baseAngles, 1]} />
                <bufferAttribute attach="attributes-baseRadius" args={[baseRadii, 1]} />
            </bufferGeometry>
        </points>
    );
};


export default function ContactScene() {
  return (
    <Canvas>
        <PerspectiveCamera makeDefault position={[0, 6, 22]} fov={50} />
        <GravityWell />
    </Canvas>
  );
}
