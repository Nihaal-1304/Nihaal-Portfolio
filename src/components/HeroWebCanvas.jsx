import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSpiderEmblem() {
  const group = new THREE.Group();

  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0xff1e42,
    emissive: 0x550012,
    emissiveIntensity: 0.9,
    metalness: 0.78,
    roughness: 0.22,
  });

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x081326,
    metalness: 0.9,
    roughness: 0.2,
  });

  const cyanGlowMat = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.85,
  });

  // Central diamond abdomen & head
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(0, 1.05);
  bodyShape.lineTo(0.28, 0.55);
  bodyShape.lineTo(0.18, 0.22);
  bodyShape.lineTo(0.42, -0.2);
  bodyShape.lineTo(0, -1.25);
  bodyShape.lineTo(-0.42, -0.2);
  bodyShape.lineTo(-0.18, 0.22);
  bodyShape.lineTo(-0.28, 0.55);
  bodyShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  });
  bodyGeo.center();
  const bodyMesh = new THREE.Mesh(bodyGeo, crimsonMat);
  group.add(bodyMesh);

  // Inner armor core plate
  const coreShape = new THREE.Shape();
  coreShape.moveTo(0, 0.58);
  coreShape.lineTo(0.18, 0.15);
  coreShape.lineTo(0, -0.65);
  coreShape.lineTo(-0.18, 0.15);
  coreShape.closePath();

  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  coreGeo.center();
  const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
  coreMesh.position.z = 0.04;
  group.add(coreMesh);

  // Build 4 mirrored pairs of razor-sharp heroic spider legs
  const legConfigs = [
    // Upper 2 pairs sweeping up
    [
      [0.2, 0.35],
      [0.72, 0.72],
      [1.05, 1.65],
      [0.82, 1.72],
      [0.56, 0.9],
      [0.16, 0.5],
    ],
    [
      [0.24, 0.18],
      [1.08, 0.58],
      [1.52, 1.38],
      [1.3, 1.46],
      [0.92, 0.76],
      [0.2, 0.32],
    ],
    // Lower 2 pairs sweeping down
    [
      [0.26, -0.05],
      [1.14, -0.35],
      [1.46, -1.32],
      [1.24, -1.36],
      [0.95, -0.52],
      [0.22, -0.18],
    ],
    [
      [0.2, -0.22],
      [0.78, -0.78],
      [0.98, -1.72],
      [0.76, -1.68],
      [0.58, -0.92],
      [0.16, -0.34],
    ],
  ];

  legConfigs.forEach((pts) => {
    [1, -1].forEach((side) => {
      const shape = new THREE.Shape();
      shape.moveTo(pts[0][0] * side, pts[0][1]);
      for (let i = 1; i < pts.length; i += 1) {
        shape.lineTo(pts[i][0] * side, pts[i][1]);
      }
      shape.closePath();

      const legGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.025,
        bevelThickness: 0.025,
      });
      legGeo.translate(0, 0, -0.07);
      const legMesh = new THREE.Mesh(legGeo, crimsonMat);
      group.add(legMesh);
    });
  });

  // Stark-Tech Orbital Energy Rings
  const ring1Geo = new THREE.TorusGeometry(2.15, 0.02, 12, 90);
  const ring1 = new THREE.Mesh(ring1Geo, cyanGlowMat);
  ring1.rotation.x = Math.PI * 0.36;
  ring1.rotation.y = Math.PI * 0.18;
  group.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.55, 0.015, 12, 90);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0xff1e42,
    transparent: true,
    opacity: 0.55,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = -Math.PI * 0.32;
  ring2.rotation.y = -Math.PI * 0.22;
  group.add(ring2);

  return { group, ring1, ring2 };
}

function createSpiderWebMesh() {
  const webGroup = new THREE.Group();
  const spokes = 16;
  const rings = 9;
  const maxRadius = 11;
  const vertices = [];
  const nodePositions = [];

  for (let s = 0; s < spokes; s += 1) {
    const angle = (s / spokes) * Math.PI * 2;
    const xEnd = Math.cos(angle) * maxRadius;
    const yEnd = Math.sin(angle) * maxRadius;
    vertices.push(0, 0, 0, xEnd, yEnd, -0.8);
  }

  for (let r = 1; r <= rings; r += 1) {
    const radius = (r / rings) * maxRadius;
    const zOffset = -(r / rings) * 0.8;
    for (let s = 0; s < spokes; s += 1) {
      const a1 = (s / spokes) * Math.PI * 2;
      const a2 = ((s + 1) / spokes) * Math.PI * 2;
      const sag1 = Math.sin(r * 0.6 + s) * 0.12;
      const sag2 = Math.sin(r * 0.6 + s + 1) * 0.12;

      const x1 = Math.cos(a1) * radius;
      const y1 = Math.sin(a1) * radius;
      const x2 = Math.cos(a2) * radius;
      const y2 = Math.sin(a2) * radius;

      vertices.push(x1, y1, zOffset + sag1, x2, y2, zOffset + sag2);
      if (r % 2 === 0) {
        nodePositions.push(x1, y1, zOffset + sag1);
      }
    }
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.17,
  });
  const webLines = new THREE.LineSegments(lineGeo, lineMat);
  webGroup.add(webLines);

  const nodesGeo = new THREE.BufferGeometry();
  nodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePositions, 3));
  const nodesMat = new THREE.PointsMaterial({
    color: 0xff3b5c,
    size: 0.08,
    transparent: true,
    opacity: 0.65,
  });
  const webNodes = new THREE.Points(nodesGeo, nodesMat);
  webGroup.add(webNodes);

  return webGroup;
}

function createNightSkyline() {
  const cityGroup = new THREE.Group();
  const buildingMat = new THREE.MeshStandardMaterial({
    color: 0x080d1a,
    roughness: 0.85,
    metalness: 0.3,
  });

  const windowVertices = [];
  for (let i = 0; i < 42; i += 1) {
    const width = 0.7 + ((i * 37) % 10) * 0.12;
    const depth = 0.7 + ((i * 19) % 8) * 0.12;
    const height = 2.5 + ((i * 53) % 14) * 0.55;
    const x = (i - 21) * 1.15 + (((i * 13) % 5) - 2) * 0.25;
    const z = -9 - ((i * 29) % 10) * 0.9;

    const geo = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geo, buildingMat);
    mesh.position.set(x, -6.2 + height / 2, z);
    cityGroup.add(mesh);

    // Subtle rooftop beacon or lit windows
    const rows = Math.floor(height * 2);
    for (let r = 0; r < rows; r += 1) {
      if ((i + r) % 3 === 0) {
        windowVertices.push(
          x + ((r % 2) - 0.5) * width * 0.45,
          -6.0 + 0.4 + r * 0.45,
          z + depth / 2 + 0.02
        );
      }
    }
  }

  const winGeo = new THREE.BufferGeometry();
  winGeo.setAttribute('position', new THREE.Float32BufferAttribute(windowVertices, 3));
  const winMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.06,
    transparent: true,
    opacity: 0.45,
  });
  cityGroup.add(new THREE.Points(winGeo, winMat));

  return cityGroup;
}

export default function HeroWebCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070e, 0.045);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 8.2);

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Heroic Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 2.2);
    scene.add(ambientLight);

    const redKeyLight = new THREE.PointLight(0xff1e42, 24, 24);
    redKeyLight.position.set(3.8, 2.4, 4.2);
    scene.add(redKeyLight);

    const cyanRimLight = new THREE.PointLight(0x00d4ff, 22, 24);
    cyanRimLight.position.set(-4.2, -2.0, 3.8);
    scene.add(cyanRimLight);

    const topSpot = new THREE.DirectionalLight(0xffffff, 1.4);
    topSpot.position.set(0, 6, 5);
    scene.add(topSpot);

    // 3D Elements
    const { group: spiderGroup, ring1, ring2 } = createSpiderEmblem();
    spiderGroup.position.set(2.3, 0.15, 0.3);
    spiderGroup.scale.setScalar(0.95);
    scene.add(spiderGroup);

    const webGroup = createSpiderWebMesh();
    webGroup.position.set(2.3, 0.15, -1.6);
    scene.add(webGroup);

    const cityGroup = createNightSkyline();
    scene.add(cityGroup);

    // Floating 3D Embers
    const particleCount = 420;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const cRed = new THREE.Color(0xff1e42);
    const cCyan = new THREE.Color(0x00d4ff);

    for (let i = 0; i < particleCount; i += 1) {
      pPositions[i * 3] = (Math.random() - 0.5) * 24;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      const chosen = i % 2 === 0 ? cRed : cCyan;
      pColors[i * 3] = chosen.r;
      pColors[i * 3 + 1] = chosen.g;
      pColors[i * 3 + 2] = chosen.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove);

    const updateResponsiveLayout = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      if (w < 960) {
        spiderGroup.position.set(0, 1.45, -0.6);
        spiderGroup.scale.setScalar(0.68);
        webGroup.position.set(0, 1.45, -2.2);
      } else {
        spiderGroup.position.set(2.35, 0.1, 0.3);
        spiderGroup.scale.setScalar(0.95);
        webGroup.position.set(2.35, 0.1, -1.6);
      }
    };
    updateResponsiveLayout();
    window.addEventListener('resize', updateResponsiveLayout);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / 900, 1);

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Emblem heroic float & cursor reaction
      spiderGroup.rotation.y = Math.sin(elapsed * 0.65) * 0.24 + pointer.x * 0.42;
      spiderGroup.rotation.x = Math.cos(elapsed * 0.5) * 0.08 - pointer.y * 0.28;
      spiderGroup.position.y += Math.sin(elapsed * 1.4) * 0.0018;

      ring1.rotation.z = elapsed * 0.55;
      ring2.rotation.z = -elapsed * 0.42;

      webGroup.rotation.z = elapsed * 0.04 + pointer.x * 0.08;
      webGroup.rotation.x = pointer.y * 0.08;

      particles.rotation.y = elapsed * 0.025 + pointer.x * 0.05;
      particles.position.y = Math.sin(elapsed * 0.3) * 0.2;

      camera.position.x = pointer.x * 0.45;
      camera.position.y = 0.2 + pointer.y * 0.3 - scrollRatio * 1.4;
      camera.position.z = 8.2 - scrollRatio * 2.2;
      camera.lookAt(0, -scrollRatio * 0.6, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', updateResponsiveLayout);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
