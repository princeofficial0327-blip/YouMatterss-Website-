import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Feedback3DSceneProps {
  className?: string;
}

/**
 * High-End 3D Luxury Visual Environment for Feedback Page.
 * Built with Three.js:
 * - Floating dark metallic architectural rings slowly rotating
 * - Floating crystalline glass geometric facets and monoliths
 * - Soft purple & cyan/blue ambient point lights
 * - 100% autonomous time/scroll animation — ZERO cursor tracking
 * - Pointer-events-none so it never hinders reading or form interaction
 */
export const Feedback3DScene: React.FC<Feedback3DSceneProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Group to hold all 3D floating luxury elements
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Materials:
    // 1. Dark Brushed Titanium / Obsidian Metallic Rings
    const darkMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x111115,
      metalness: 0.95,
      roughness: 0.18,
    });

    // 2. Purple Anodized Titanium Ring Accent
    const purpleMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x5e0ed7,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x220555,
      emissiveIntensity: 0.4,
    });

    // 3. Tinted Translucent Glass Geometric Facets
    const darkGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x181822,
      metalness: 0.1,
      roughness: 0.08,
      transmission: 0.82,
      thickness: 1.6,
      transparent: true,
      opacity: 0.75,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    // Mesh 1: Large Floating Orbital Ring (Outer)
    const ringGeo1 = new THREE.TorusGeometry(8.5, 0.08, 32, 120);
    const ring1 = new THREE.Mesh(ringGeo1, darkMetalMaterial);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    worldGroup.add(ring1);

    // Mesh 2: Intermediate Orbital Ring (Tilted, with subtle purple tint)
    const ringGeo2 = new THREE.TorusGeometry(6.2, 0.06, 32, 100);
    const ring2 = new THREE.Mesh(ringGeo2, purpleMetalMaterial);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.z = Math.PI / 5;
    worldGroup.add(ring2);

    // Mesh 3: Inner Thin Gyroscope Ring
    const ringGeo3 = new THREE.TorusGeometry(4.0, 0.05, 32, 80);
    const ring3 = new THREE.Mesh(ringGeo3, darkMetalMaterial);
    ring3.rotation.y = Math.PI / 3;
    worldGroup.add(ring3);

    // Floating Geometric Glass Shards & Monoliths
    const shards: THREE.Mesh[] = [];
    const shardGeos = [
      new THREE.OctahedronGeometry(1.2, 0),
      new THREE.IcosahedronGeometry(0.9, 0),
      new THREE.BoxGeometry(0.8, 2.2, 0.4),
      new THREE.TetrahedronGeometry(1.0, 0),
      new THREE.OctahedronGeometry(0.7, 0),
    ];

    const shardPositions = [
      { x: -9, y: 3.5, z: -2, rx: 0.2, ry: 0.5 },
      { x: 8.5, y: -2.5, z: 1, rx: 0.8, ry: 0.3 },
      { x: -7, y: -4, z: 2, rx: 0.4, ry: 0.9 },
      { x: 7.5, y: 4.5, z: -3, rx: 0.1, ry: 0.6 },
      { x: 0, y: 5.5, z: -1, rx: 0.7, ry: 0.2 },
      { x: -3.5, y: -6, z: 0, rx: 0.5, ry: 0.4 },
    ];

    shardPositions.forEach((pos, i) => {
      const geo = shardGeos[i % shardGeos.length];
      const shard = new THREE.Mesh(geo, darkGlassMaterial);
      shard.position.set(pos.x, pos.y, pos.z);
      shard.rotation.set(pos.rx, pos.ry, 0);
      worldGroup.add(shard);
      shards.push(shard);
    });

    // Lighting (Controlled, moody luxury setup)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    // Key Light (Clean directional white light)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(10, 15, 12);
    scene.add(keyLight);

    // Brand Purple Accent Point Light
    const purpleLight = new THREE.PointLight(0x5e0ed7, 3.5, 45);
    purpleLight.position.set(-8, 6, 8);
    scene.add(purpleLight);

    // Very subtle Blue Atmospheric Fill Light (0.04 range equivalent)
    const blueFillLight = new THREE.PointLight(0x2563eb, 1.8, 40);
    blueFillLight.position.set(10, -8, 6);
    scene.add(blueFillLight);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Scroll interaction (Autonomous camera elevation without cursor tracking)
    let scrollY = window.scrollY;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Animation Loop with Visibility & Intersection Optimization
    let animationFrameId: number;
    let clock = new THREE.Clock();
    let isVisible = true;
    let isRunning = false;

    const animate = () => {
      if (!isRunning) return;
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Slow, heavy architectural rotation of metallic rings
      ring1.rotation.z = elapsedTime * 0.06;
      ring1.rotation.x = Math.PI / 3 + Math.sin(elapsedTime * 0.1) * 0.05;

      ring2.rotation.y = elapsedTime * 0.08;
      ring2.rotation.z = Math.PI / 5 + Math.cos(elapsedTime * 0.12) * 0.06;

      ring3.rotation.x = elapsedTime * 0.1;
      ring3.rotation.y = Math.PI / 3 + Math.sin(elapsedTime * 0.08) * 0.04;

      // Gentle floating oscillation for glass shards
      shards.forEach((shard, idx) => {
        shard.rotation.x += 0.003 * (idx % 2 === 0 ? 1 : -1);
        shard.rotation.y += 0.004 * (idx % 3 === 0 ? 1 : -1);
        shard.position.y += Math.sin(elapsedTime * 0.8 + idx) * 0.003;
      });

      // Subtle reaction to page scroll (smooth parallax depth)
      const targetGroupY = (scrollY * 0.003) % 4;
      worldGroup.position.y = THREE.MathUtils.lerp(worldGroup.position.y, -targetGroupY, 0.05);

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!isRunning && isVisible && typeof document !== 'undefined' && !document.hidden) {
        isRunning = true;
        clock.start();
        animate();
      }
    };

    const stopLoop = () => {
      if (isRunning) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
        clock.stop();
      }
    };

    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      isVisible = entry ? entry.isIntersecting : true;
      if (isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    }, { threshold: 0 });
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    // Cleanup
    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      shardGeos.forEach((g) => g.dispose());
      darkMetalMaterial.dispose();
      purpleMetalMaterial.dispose();
      darkGlassMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
