import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BlueLotusCanvasProps {
  bloomProgress?: number; // 0 to 1
  interactive?: boolean;
  className?: string;
  onBloomChange?: (val: number) => void;
}

export const BlueLotusCanvas: React.FC<BlueLotusCanvasProps> = ({
  bloomProgress = 0.85,
  interactive = true,
  className = '',
  onBloomChange
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [internalBloom, setInternalBloom] = useState(bloomProgress);
  const targetBloomRef = useRef(bloomProgress);
  const currentBloomRef = useRef(bloomProgress);

  useEffect(() => {
    targetBloomRef.current = bloomProgress;
  }, [bloomProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 520;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101526);
    scene.fog = new THREE.FogExp2(0x101526, 0.035);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.2, 7.5);
    camera.lookAt(0, 0.4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x1e2749, 1.8);
    scene.add(ambientLight);

    // Central golden warm glow from stamen
    const centerPointLight = new THREE.PointLight(0xd9bd79, 3.5, 6);
    centerPointLight.position.set(0, 0.6, 0);
    scene.add(centerPointLight);

    // Cyan / lotus blue soft overhead rim light
    const overheadLight = new THREE.DirectionalLight(0x9dbbe8, 2.2);
    overheadLight.position.set(2, 8, 4);
    scene.add(overheadLight);

    // Deep blue rim back light
    const backRimLight = new THREE.DirectionalLight(0x3f68c9, 2.8);
    backRimLight.position.set(-3, 3, -6);
    scene.add(backRimLight);

    // Group for the entire lotus flower
    const lotusGroup = new THREE.Group();
    scene.add(lotusGroup);

    // Procedural Petal Creation
    // 4 rings: 8 outer, 8 mid-outer, 8 mid-inner, 8 inner = 32 petals
    interface PetalInstance {
      mesh: THREE.Mesh;
      baseAngleX: number;
      targetAngleX: number;
      closedAngleX: number;
      openAngleX: number;
      ringIndex: number;
      rotationY: number;
    }

    const petals: PetalInstance[] = [];

    // Helper to build a curved lotus petal geometry
    function createPetalGeometry(width: number, length: number, curvature: number): THREE.BufferGeometry {
      const uSegments = 16;
      const vSegments = 24;
      const positions: number[] = [];
      const normals: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let j = 0; j <= vSegments; j++) {
        const v = j / vSegments; // 0 (base) to 1 (tip)
        // Profile width: widest at 55%, tapering to base and sharp pointed tip
        const widthFactor = Math.sin(Math.pow(v, 0.75) * Math.PI) * width;
        // Backward and upward curvature
        const curveOffset = Math.pow(v, 1.6) * curvature;
        const yPos = v * length;

        for (let i = 0; i <= uSegments; i++) {
          const u = (i / uSegments) - 0.5; // -0.5 to +0.5
          const xPos = u * widthFactor;
          // Cup shape: hollow in center
          const zCup = -(1 - Math.cos(u * Math.PI)) * (width * 0.45) + curveOffset;

          positions.push(xPos, yPos, zCup);

          // Normal approximations
          normals.push(u * 0.4, 0.8 - v * 0.3, 0.7);
          uvs.push(i / uSegments, v);
        }
      }

      for (let j = 0; j < vSegments; j++) {
        for (let i = 0; i < uSegments; i++) {
          const a = j * (uSegments + 1) + i;
          const b = (j + 1) * (uSegments + 1) + i;
          const c = (j + 1) * (uSegments + 1) + (i + 1);
          const d = j * (uSegments + 1) + (i + 1);

          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
      geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geom.setIndex(indices);
      geom.computeVertexNormals();
      return geom;
    }

    // Colors
    const lotusDeepColor = new THREE.Color(0x1c2966); // deep indigo root
    const lotusBodyColor = new THREE.Color(0x3861c4); // glowing blue lotus
    const lotusMistColor = new THREE.Color(0x9ec0f2); // misty luminous tip

    // Materials per ring for nuanced translucency
    const ringMaterials = [
      new THREE.MeshStandardMaterial({
        color: lotusBodyColor,
        roughness: 0.35,
        metalness: 0.08,
        emissive: 0x14204d,
        emissiveIntensity: 0.45,
        side: THREE.DoubleSide
      }),
      new THREE.MeshStandardMaterial({
        color: lotusMistColor,
        roughness: 0.3,
        metalness: 0.05,
        emissive: 0x1c2f6d,
        emissiveIntensity: 0.5,
        side: THREE.DoubleSide
      }),
      new THREE.MeshStandardMaterial({
        color: lotusBodyColor,
        roughness: 0.32,
        metalness: 0.05,
        emissive: 0x223778,
        emissiveIntensity: 0.55,
        side: THREE.DoubleSide
      }),
      new THREE.MeshStandardMaterial({
        color: lotusDeepColor,
        roughness: 0.4,
        metalness: 0.1,
        emissive: 0x111c42,
        emissiveIntensity: 0.4,
        side: THREE.DoubleSide
      })
    ];

    const ringConfigs = [
      // innermost (ring 0): opens earliest, tightest
      { count: 8, radius: 0.22, length: 1.25, width: 0.55, curvature: 0.45, closedAngle: 0.15, openAngle: 0.72, ring: 0 },
      // mid-inner (ring 1)
      { count: 8, radius: 0.42, length: 1.55, width: 0.68, curvature: 0.65, closedAngle: 0.22, openAngle: 0.98, ring: 1 },
      // mid-outer (ring 2)
      { count: 8, radius: 0.65, length: 1.85, width: 0.82, curvature: 0.85, closedAngle: 0.32, openAngle: 1.24, ring: 2 },
      // outermost (ring 3): wide open, rests near water
      { count: 8, radius: 0.92, length: 2.15, width: 0.96, curvature: 1.15, closedAngle: 0.45, openAngle: 1.48, ring: 3 }
    ];

    ringConfigs.forEach((config) => {
      const geom = createPetalGeometry(config.width, config.length, config.curvature);
      const angleStep = (Math.PI * 2) / config.count;
      const offsetRotation = config.ring * (Math.PI / 8); // Golden-like staggering

      for (let i = 0; i < config.count; i++) {
        const rotY = i * angleStep + offsetRotation;
        const mesh = new THREE.Mesh(geom, ringMaterials[config.ring]);
        
        // Pivot point at the base of the petal
        const pivot = new THREE.Group();
        pivot.position.set(
          Math.cos(rotY) * config.radius,
          0.05 + config.ring * 0.04,
          Math.sin(rotY) * config.radius
        );
        pivot.rotation.y = -rotY + Math.PI / 2;
        
        mesh.rotation.x = config.openAngle;
        pivot.add(mesh);
        lotusGroup.add(pivot);

        petals.push({
          mesh,
          baseAngleX: config.openAngle,
          targetAngleX: config.openAngle,
          closedAngleX: config.closedAngle,
          openAngleX: config.openAngle,
          ringIndex: config.ring,
          rotationY: rotY
        });
      }
    });

    // Center Golden Seed Pod (Karnika)
    const seedPodGeom = new THREE.CylinderGeometry(0.32, 0.22, 0.24, 18);
    const seedPodMat = new THREE.MeshStandardMaterial({
      color: 0xd9bd79,
      metalness: 0.4,
      roughness: 0.3,
      emissive: 0x7a5b25,
      emissiveIntensity: 0.6
    });
    const seedPod = new THREE.Mesh(seedPodGeom, seedPodMat);
    seedPod.position.set(0, 0.15, 0);
    lotusGroup.add(seedPod);

    // Stamens (Kesara) ~54 gold filaments with glowing heads
    const stamenGroup = new THREE.Group();
    const stamenGeom = new THREE.CylinderGeometry(0.012, 0.012, 0.35, 5);
    const stamenMat = new THREE.MeshStandardMaterial({
      color: 0xf5df98,
      emissive: 0xab8140,
      emissiveIntensity: 0.8
    });
    const headGeom = new THREE.SphereGeometry(0.025, 6, 6);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xffea9f,
      emissive: 0xd9bd79,
      emissiveIntensity: 1.2
    });

    for (let s = 0; s < 52; s++) {
      const sAngle = (s / 52) * Math.PI * 2;
      const sRad = 0.26 + Math.random() * 0.08;
      const filament = new THREE.Mesh(stamenGeom, stamenMat);
      filament.position.set(Math.cos(sAngle) * sRad, 0.22, Math.sin(sAngle) * sRad);
      filament.rotation.z = (Math.cos(sAngle) * 0.25);
      filament.rotation.x = -(Math.sin(sAngle) * 0.25);
      
      const head = new THREE.Mesh(headGeom, headMat);
      head.position.set(0, 0.18, 0);
      filament.add(head);
      stamenGroup.add(filament);
    }
    lotusGroup.add(stamenGroup);

    // Water Surface with concentric waves & subtle reflection
    const waterGeom = new THREE.PlaneGeometry(16, 16, 48, 48);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0c1020,
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.94
    });
    const water = new THREE.Mesh(waterGeom, waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = -0.05;
    scene.add(water);

    // Drifting Golden Pollen Particles
    const pollenCount = 85;
    const pollenGeom = new THREE.BufferGeometry();
    const pollenPositions = new Float32Array(pollenCount * 3);
    const pollenVelocities = new Float32Array(pollenCount * 3);

    for (let p = 0; p < pollenCount; p++) {
      pollenPositions[p * 3] = (Math.random() - 0.5) * 4.5;
      pollenPositions[p * 3 + 1] = Math.random() * 3.5;
      pollenPositions[p * 3 + 2] = (Math.random() - 0.5) * 4.5;

      pollenVelocities[p * 3] = (Math.random() - 0.5) * 0.003;
      pollenVelocities[p * 3 + 1] = 0.004 + Math.random() * 0.007; // drift upward
      pollenVelocities[p * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }

    pollenGeom.setAttribute('position', new THREE.BufferAttribute(pollenPositions, 3));
    const pollenMat = new THREE.PointsMaterial({
      color: 0xd9bd79,
      size: 0.065,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const pollenPoints = new THREE.Points(pollenGeom, pollenMat);
    scene.add(pollenPoints);

    // Interactive pointer response
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
      targetRotationY = x * 0.22; // ~12 degrees
      targetRotationX = -y * 0.14;
    };

    const handleClick = () => {
      // Gentle bloom pulse on click
      const nextBloom = currentBloomRef.current > 0.5 ? 0.35 : 0.95;
      targetBloomRef.current = nextBloom;
      if (onBloomChange) onBloomChange(nextBloom);
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('click', handleClick);

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newW = entry.contentRect.width;
        const newH = entry.contentRect.height;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // Visibility observer to pause rendering when offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    intersectionObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth bloom lerp
      currentBloomRef.current += (targetBloomRef.current - currentBloomRef.current) * 0.05;
      const b = currentBloomRef.current;
      setInternalBloom(b);

      // Update petal angles according to bloom level
      petals.forEach((petal) => {
        // Inner rings open earlier, outer rings open later
        const delay = (3 - petal.ringIndex) * 0.16;
        const normalized = Math.max(0, Math.min(1, (b - delay) / (1 - delay * 0.6)));
        const targetAngle = petal.closedAngleX + (petal.openAngleX - petal.closedAngleX) * normalized;
        petal.mesh.rotation.x += (targetAngle - petal.mesh.rotation.x) * 0.08;
      });

      // Subtle water undulation
      const posAttr = waterGeom.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const u = posAttr.getX(i);
        const v = posAttr.getY(i);
        const dist = Math.sqrt(u * u + v * v);
        const wave = Math.sin(dist * 3.5 - elapsed * 2.2) * 0.025 * Math.exp(-dist * 0.25);
        posAttr.setZ(i, wave);
      }
      posAttr.needsUpdate = true;

      // Lotus gentle drift and breathing
      lotusGroup.rotation.y += 0.0018;
      lotusGroup.position.y = Math.sin(elapsed * 1.4) * 0.04;
      lotusGroup.rotation.x += (targetRotationX - lotusGroup.rotation.x) * 0.06;
      lotusGroup.rotation.z += (-targetRotationY * 0.5 - lotusGroup.rotation.z) * 0.06;

      // Stamen gentle golden pulse
      centerPointLight.intensity = 3.2 + Math.sin(elapsed * 2.5) * 0.8;

      // Pollen drift animation
      const pPositions = pollenGeom.attributes.position.array as Float32Array;
      for (let p = 0; p < pollenCount; p++) {
        pPositions[p * 3 + 1] += pollenVelocities[p * 3 + 1];
        pPositions[p * 3] += Math.sin(elapsed + p) * 0.002;
        // Reset when reaches ceiling
        if (pPositions[p * 3 + 1] > 3.8) {
          pPositions[p * 3 + 1] = 0.1;
          pPositions[p * 3] = (Math.random() - 0.5) * 3;
          pPositions[p * 3 + 2] = (Math.random() - 0.5) * 3;
        }
      }
      pollenGeom.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      if (!isReady) setIsReady(true);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('click', handleClick);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // WebGL Fallback if device does not support WebGL
  if (!webglSupported) {
    return (
      <div className={`relative flex items-center justify-center bg-[#101526] overflow-hidden ${className}`}>
        <svg viewBox="0 0 200 200" className="w-56 h-56 text-[#3f68c9] animate-pulse">
          <circle cx="100" cy="100" r="85" fill="#161c31" stroke="#ab8140" strokeWidth="1" />
          <circle cx="100" cy="100" r="14" fill="#d9bd79" />
          {/* Stylized Lotus Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse 
              key={i} 
              cx="100" 
              cy="62" 
              rx="16" 
              ry="32" 
              fill="#3f68c9" 
              opacity="0.8" 
              transform={`rotate(${angle} 100 100)`} 
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full select-none bg-[#101526]">
      <div 
        ref={mountRef} 
        className={`w-full h-full overflow-hidden transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isReady ? 'opacity-100' : 'opacity-0'
        } ${className}`} 
      />
      
      {/* Bloom scrubber control affordance at the bottom of the arch */}
      {interactive && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 bg-[#0d1122]/85 backdrop-blur-sm border border-[#d3c091]/30 rounded-none text-[11px] text-[#efe3c6]">
          <span className="text-[#d9bd79] text-xs">🪷</span>
          <span className="font-serif italic tracking-wide">Bloom:</span>
          <input 
            type="range" 
            min="0.1" 
            max="1.0" 
            step="0.01" 
            value={internalBloom}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              targetBloomRef.current = val;
              setInternalBloom(val);
              if (onBloomChange) onBloomChange(val);
            }}
            className="w-20 accent-[#3f68c9] cursor-pointer"
            aria-label="Lotus bloom adjustment"
          />
          <span className="font-mono text-[10px] text-[#9dbbe8] w-7">
            {Math.round(internalBloom * 100)}%
          </span>
        </div>
      )}
    </div>
  );
};
