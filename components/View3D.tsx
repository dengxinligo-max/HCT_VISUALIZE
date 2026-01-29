import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line, Billboard, Html } from '@react-three/drei';
import * as THREE from 'three';
import { HctColorData, getContrastText } from '../utils/color';

interface View3DProps {
  colors: HctColorData[];
}

const HctPoint: React.FC<{ color: HctColorData }> = ({ color }) => {
    // New Mapping based on user request:
    // H (Hue) -> Polar Angle
    // C (Chroma) -> Height (Y axis)
    // T (Tone) -> Radius
    
    // Scale Tone (0-100) to Radius (0-10)
    // Scale Chroma (0-150) to Height (0-10)
    
    const angle = (color.hue * Math.PI) / 180;
    const radius = (color.tone / 100) * 10; 
    const height = (color.chroma / 150) * 10; 

    const x = radius * Math.cos(angle);
    const z = radius * Math.sin(angle);
    const y = height;

    const [hovered, setHovered] = React.useState(false);

    return (
        <group position={[x, y, z]}>
            <mesh 
                onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
                onPointerOut={() => setHovered(false)}
            >
                <sphereGeometry args={[hovered ? 0.4 : 0.2, 32, 32]} />
                <meshStandardMaterial 
                    color={color.hex} 
                    emissive={color.hex}
                    emissiveIntensity={0.2}
                    roughness={0.1}
                    metalness={0.1}
                />
            </mesh>
            {/* Stem line to connect to the plane (Chroma=0) */}
             <Line
                points={[[0, 0, 0], [0, -y, 0]]} 
                color={color.hex}
                opacity={0.3}
                transparent
                lineWidth={1}
             />
             
            {hovered && (
                <Html distanceFactor={10}>
                    <div className="bg-slate-900/90 backdrop-blur-md p-2 rounded border border-slate-600 shadow-xl text-xs pointer-events-none w-32 z-50">
                        <div className="font-bold text-white mb-1">{color.hex}</div>
                        <div className="grid grid-cols-3 gap-1 text-slate-300 font-mono text-[10px]">
                            <div>H:{Math.round(color.hue)}</div>
                            <div>C:{Math.round(color.chroma)}</div>
                            <div>T:{Math.round(color.tone)}</div>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
};

const Axes = () => {
    return (
        <group>
            {/* Vertical Chroma Axis */}
            <Line points={[[0, 0, 0], [0, 10, 0]]} color="#475569" lineWidth={2} />
            <Billboard position={[0, 10.5, 0]}>
                <Text fontSize={0.5} color="#94a3b8">Chroma (Height)</Text>
            </Billboard>

            {/* Circular rings for Tone (Radius) */}
            {/* Tone goes from 0 (center) to 100 (radius 10) */}
            {[2.5, 5, 7.5, 10].map((r, i) => (
                 <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                    <ringGeometry args={[r - 0.05, r, 64]} />
                    <meshBasicMaterial color="#334155" transparent opacity={0.3} side={THREE.DoubleSide} />
                 </mesh>
            ))}
             <Billboard position={[10.5, 0, 0]}>
                <Text fontSize={0.5} color="#94a3b8">Tone (Radius)</Text>
            </Billboard>
            
            {/* Radial lines for Hue */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const r = 10;
                return (
                    <Line 
                        key={deg}
                        points={[[0, 0, 0], [r * Math.cos(rad), 0, r * Math.sin(rad)]]} 
                        color="#334155" 
                        lineWidth={1} 
                    />
                )
            })}
        </group>
    );
}

const SceneContent: React.FC<{ colors: HctColorData[] }> = ({ colors }) => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, 10, -10]} intensity={0.5} />
            <Axes />
            {colors.map(c => <HctPoint key={c.id} color={c} />)}
            {/* Controls target 0,0,0 by default which is the base of our chart */}
            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
            <gridHelper args={[20, 20, 0x1e293b, 0x1e293b]} position={[0, 0, 0]} />
        </>
    );
}

export const View3D: React.FC<View3DProps> = ({ colors }) => {
  return (
    <div className="w-full h-full bg-slate-950 relative">
        <Canvas camera={{ position: [15, 15, 15], fov: 45 }}>
            <SceneContent colors={colors} />
        </Canvas>
        
        <div className="absolute bottom-6 left-6 pointer-events-none">
             <div className="bg-slate-900/80 backdrop-blur p-3 rounded-lg border border-slate-700 text-xs text-slate-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-slate-600 rounded-full"></div> 
                    <span>Height: Chroma (0-150)</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-slate-600 rounded-full"></div> 
                    <span>Radius: Tone (0-100)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-slate-600 rounded-full"></div> 
                    <span>Angle: Hue (0-360°)</span>
                </div>
             </div>
        </div>
    </div>
  );
};
