"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import * as topojson from "topojson-client";
import type { TravelPlace } from "@/data/travels";

const RADIUS = 2;

function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

function ContinentLines({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [lines, setLines] = useState<THREE.Line[]>([]);

  useFrame((_s, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json")
      .then((r) => r.json())
      .then((topology) => {
        const land = topojson.feature(topology, topology.objects.land) as any;
        const color = isDark ? "#38BDF8" : "#0EA5E9";
        const material = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.35,
        });

        const result: THREE.Line[] = [];

        function processCoords(ring: number[][]) {
          const points: THREE.Vector3[] = [];
          for (const [lng, lat] of ring) {
            points.push(latLngToVec3(lat, lng, RADIUS));
          }
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          result.push(new THREE.Line(geo, material));
        }

        for (const feature of land.type === "FeatureCollection" ? land.features : [land]) {
          const geom = feature.geometry;
          if (geom.type === "Polygon") {
            for (const ring of geom.coordinates) processCoords(ring);
          } else if (geom.type === "MultiPolygon") {
            for (const polygon of geom.coordinates) {
              for (const ring of polygon) processCoords(ring);
            }
          }
        }

        setLines(result);
      });
  }, [isDark]);

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function GlobeGlass({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = isDark ? "#132F4C" : "#e0f2fe";

  useFrame((_s, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.08;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[RADIUS, 48, 48]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.15}
        roughness={0.1}
        metalness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.05}
        transmission={0.6}
        ior={1.5}
        side={THREE.FrontSide}
      />
    </mesh>
  );
}

function TravelDots({ places, isDark }: { places: TravelPlace[]; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const dotColor = isDark ? "#FB923C" : "#F97316";

  useFrame((_s, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  const positions = useMemo(
    () => places.map((p) => latLngToVec3(p.lat, p.lng, RADIUS + 0.02)),
    [places]
  );

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <group key={places[i].id} position={pos}>
          <mesh>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color={dotColor} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color={dotColor} transparent opacity={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ArcLines({ places, isDark }: { places: TravelPlace[]; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lineColor = isDark ? "#38BDF8" : "#0EA5E9";

  useFrame((_s, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  const sorted = useMemo(
    () => [...places].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [places]
  );

  const lines = useMemo(() => {
    const result: THREE.Line[] = [];
    const material = new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: 0.15,
    });
    for (let i = 0; i < sorted.length - 1; i++) {
      const start = latLngToVec3(sorted[i].lat, sorted[i].lng, RADIUS + 0.02);
      const end = latLngToVec3(sorted[i + 1].lat, sorted[i + 1].lng, RADIUS + 0.02);
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS + 0.5);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      result.push(new THREE.Line(geo, material));
    }
    return result;
  }, [sorted, lineColor]);

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function Atmosphere({ isDark }: { isDark: boolean }) {
  return (
    <mesh>
      <sphereGeometry args={[RADIUS + 0.12, 48, 48]} />
      <meshBasicMaterial
        color={isDark ? "#0EA5E9" : "#38BDF8"}
        transparent
        opacity={0.04}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

interface GlobeProps {
  places: TravelPlace[];
  isDark: boolean;
}

export default function Globe({ places, isDark }: GlobeProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 1.5, 6.2], fov: 42 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={0.8} />
        <directionalLight position={[-3, -2, -3]} intensity={0.2} />
        <GlobeGlass isDark={isDark} />
        <ContinentLines isDark={isDark} />
        <TravelDots places={places} isDark={isDark} />
        <ArcLines places={places} isDark={isDark} />
        <Atmosphere isDark={isDark} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  );
}
