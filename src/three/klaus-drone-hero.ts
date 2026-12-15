import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export type SprayMode = 'foam' | 'water';

export interface DroneHeroController {
  setSprayMode: (mode: SprayMode) => void;
  triggerOrbitPulse: () => void;
  dispose: () => void;
}

/* ==========================================================================
   1. TEXTURAS PROCEDURAIS PBR EM ALTA RESOLUÇÃO (FIBRA DE CARBONO, MOTOR X9, DECALQUE)
   ========================================================================== */
function createCarbonWeaveTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const cColor = document.createElement('canvas');
  const cRough = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cColor.width = cRough.width = cBump.width = size;
  cColor.height = cRough.height = cBump.height = size;

  const ctxC = cColor.getContext('2d')!;
  const ctxR = cRough.getContext('2d')!;
  const ctxB = cBump.getContext('2d')!;

  ctxC.fillStyle = '#181D24';
  ctxC.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#7A7A7A';
  ctxR.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const diag = ((x / cell + y / cell) % 4 + 4) % 4;
      const isWarp = diag < 2;
      ctxC.fillStyle = isWarp ? '#232A34' : '#12161C';
      ctxC.fillRect(x + 1, y + 1, cell - 2, cell - 2);

      // Micro fiber strands
      ctxC.fillStyle = isWarp ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.16)';
      if (isWarp) {
        ctxC.fillRect(x + 2, y + 4, cell - 4, 3);
        ctxC.fillRect(x + 2, y + 10, cell - 4, 3);
      } else {
        ctxC.fillRect(x + 4, y + 2, 3, cell - 4);
        ctxC.fillRect(x + 10, y + 2, 3, cell - 4);
      }

      ctxR.fillStyle = isWarp ? '#585858' : '#969696';
      ctxR.fillRect(x + 1, y + 1, cell - 2, cell - 2);

      ctxB.fillStyle = isWarp ? '#B8B8B8' : '#525252';
      ctxB.fillRect(x + 2, y + 2, cell - 4, cell - 4);
    }
  }

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(cRough);
  const bumpMap = new THREE.CanvasTexture(cBump);

  for (const t of [map, roughnessMap, bumpMap]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(8, 2);
    t.anisotropy = 8;
  }
  return { map, roughnessMap, bumpMap };
}

function createCanopyTopTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Matte molded carbon-composite dark base (rich contrast so KLAUS isotype pops crisply under key light)
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 50, w * 0.5, h * 0.5, w * 0.56);
  grad.addColorStop(0, '#12171F');
  grad.addColorStop(0.65, '#0C1016');
  grad.addColorStop(1, '#080B0F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle aerodynamic molded panel lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.14);
  ctx.lineTo(w * 0.17, h * 0.52);
  ctx.lineTo(w * 0.26, h * 0.86);
  ctx.moveTo(w * 0.78, h * 0.14);
  ctx.lineTo(w * 0.83, h * 0.52);
  ctx.lineTo(w * 0.74, h * 0.86);
  ctx.stroke();

  // Official KLAUS Isotype ONLY (exact vector polygons from Klaus_Simbolo_Transparente.svg, viewBox 0..512)
  // Compensate PlaneGeometry(0.34, 0.39) aspect ratio so the isotype renders 1:1 undistorted in 3D space
  const isotypePolygons: Array<{ fill: string; pts: Array<[number, number]> }> = [
    {
      fill: '#F4F6F8',
      pts: [
        [276.64, 108.08], [166.56, 108.08], [108.08, 166.56], [108.08, 345.44],
        [166.56, 403.92], [311.04, 403.92], [290.40, 376.40], [178.60, 376.40],
        [135.60, 333.40], [135.60, 178.60], [178.60, 135.60], [259.44, 135.60],
      ],
    },
    {
      fill: '#F4F6F8',
      pts: [[170.00, 176.88], [211.28, 156.24], [211.28, 352.32], [170.00, 352.32]],
    },
    {
      fill: '#F4F6F8',
      pts: [[228.48, 249.12], [335.12, 152.80], [359.20, 176.88], [252.56, 273.20]],
    },
    {
      fill: '#F4F6F8',
      pts: [[340.28, 132.16], [360.92, 132.16], [360.92, 159.68], [340.28, 159.68]],
    },
    {
      fill: '#F4F6F8',
      pts: [[297.28, 113.24], [407.36, 113.24], [398.76, 128.72], [305.88, 128.72]],
    },
    {
      fill: '#F2541B',
      pts: [[264.60, 278.36], [278.36, 264.60], [407.36, 342.00], [388.44, 362.64]],
    },
    {
      fill: '#F2541B',
      pts: [[252.56, 290.40], [261.16, 281.80], [378.12, 371.24], [355.76, 390.16]],
    },
  ];

  ctx.save();
  ctx.translate(w * 0.5, h * 0.50);
  const symbolScale = 1.76;
  const aspectCompY = 0.34 / 0.39;
  ctx.scale(symbolScale, symbolScale * aspectCompY);
  ctx.translate(-257.7, -256.0);

  for (const poly of isotypePolygons) {
    ctx.fillStyle = poly.fill;
    ctx.beginPath();
    poly.pts.forEach(([px, py], idx) => {
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createMotorX9BandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F1318';
  ctx.fillRect(0, 0, 512, 128);

  // Vertical stator cooling ribs
  ctx.fillStyle = '#202730';
  for (let x = 0; x < 512; x += 16) {
    ctx.fillRect(x, 14, 6, 100);
  }

  // Crisp metallic silver trim lines top & bottom
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 118, 512, 10);

  // Authentic "X9" stencil on opposite sides of motor bell
  for (const cx of [128, 384]) {
    ctx.fillStyle = '#0F1318';
    ctx.fillRect(cx - 48, 22, 96, 84);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 44, 26, 88, 76);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 46px "Schibsted Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('X9', cx, 66);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createArmIdBandTexture(label: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#0B0F14';
  ctx.font = '800 54px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRotorBlurTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  // Radial swept blade motion-blur sectors + tip safety ring
  for (let i = 0; i < 4; i++) {
    const baseA = (i * Math.PI) / 2;
    const steps = 26;
    for (let s = 0; s < steps; s++) {
      const frac = s / steps;
      const a0 = baseA + (frac - 0.5) * 0.55;
      const a1 = a0 + 0.032;
      const alpha = Math.sin(frac * Math.PI) * 0.16;
      ctx.fillStyle = `rgba(26, 32, 42, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, size * 0.48, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Subtle specular outer tip vapor ring
  const rg = ctx.createRadialGradient(cx, cy, size * 0.12, cx, cy, size * 0.485);
  rg.addColorStop(0, 'rgba(255,255,255,0)');
  rg.addColorStop(0.84, 'rgba(200,215,230,0.03)');
  rg.addColorStop(0.96, 'rgba(242,84,27,0.18)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSprayFanTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // High-velocity laminar pressure streaks radiating from v=0 (nozzle) to v=1 (spray front)
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / (h - 1); // 0 at nozzle, 1 at far end
    const longFade = Math.pow(1.0 - v, 1.35) * Math.min(1.0, v * 14.0);
    for (let x = 0; x < w; x++) {
      const u = (x / (w - 1)) * 2.0 - 1.0; // -1..1 across fan width
      const edgeFade = Math.max(0, 1.0 - Math.pow(Math.abs(u), 2.1));
      // Multi-frequency turbulent liquid filaments
      const streak =
        0.58 +
        0.24 * Math.sin(u * 34.0 + v * 10.0) +
        0.18 * Math.cos(u * 78.0 - v * 18.0);
      const alpha = Math.max(0, Math.min(1, longFade * edgeFade * streak));
      const idx = (y * w + x) * 4;
      data[idx] = 248;
      data[idx + 1] = 252;
      data[idx + 2] = 255;
      data[idx + 3] = Math.round(alpha * 235);
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDropletSpriteTexture(): THREE.CanvasTexture {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  g.addColorStop(0.45, 'rgba(235, 248, 255, 0.55)');
  g.addColorStop(1, 'rgba(220, 242, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 12, s / 2, s / 2, s * 0.48);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

/* ==========================================================================
   2. GEOMETRIAS ESPECIAIS: PARA-CHOQUE CURVO FURADO 360° & PÁS DE CARBONO 34"
   ========================================================================== */
/**
 * Builds the authentic curved perforated SkyClean corner bumper guard:
 * Flat extruded band with 7 circular through-holes bent smoothly onto a cylinder arc of radius R.
 */
function createPerforatedCornerBumperGeometry(
  radius: number,
  arcAngleRad: number,
  height: number,
  thickness: number,
  holeCount = 7,
): THREE.BufferGeometry {
  const arcLen = radius * arcAngleRad;
  const halfL = arcLen * 0.5;
  const halfH = height * 0.5;
  const endR = halfH * 0.72;

  // Rounded stadium strip in 2D (x in [-halfL..halfL], y in [-halfH..halfH])
  const shape = new THREE.Shape();
  shape.moveTo(-halfL + endR, -halfH);
  shape.lineTo(halfL - endR, -halfH);
  shape.quadraticCurveTo(halfL, -halfH, halfL, -halfH + endR);
  shape.lineTo(halfL, halfH - endR);
  shape.quadraticCurveTo(halfL, halfH, halfL - endR, halfH);
  shape.lineTo(-halfL + endR, halfH);
  shape.quadraticCurveTo(-halfL, halfH, -halfL, halfH - endR);
  shape.lineTo(-halfL, -halfH + endR);
  shape.quadraticCurveTo(-halfL, -halfH, -halfL + endR, -halfH);

  // Punch 7 real circular lightening holes right through the bumper
  const usableSpan = arcLen * 0.78;
  const holeRadius = height * 0.295;
  for (let i = 0; i < holeCount; i++) {
    const frac = holeCount === 1 ? 0.5 : i / (holeCount - 1) - 0.5;
    const hx = frac * usableSpan;
    const hole = new THREE.Path();
    hole.absarc(hx, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0022,
    bevelSegments: 2,
    curveSegments: 20,
    steps: 1,
  });

  // Bend flat X along circular arc around Y axis, centered on angle 0 (+X direction)
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const xFlat = pos.getX(i);
    const yFlat = pos.getY(i);
    const zFlat = pos.getZ(i) - thickness * 0.5;
    const theta = xFlat / radius;
    const r = radius + zFlat;
    pos.setXYZ(i, r * Math.cos(theta), yFlat, r * Math.sin(theta));
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a realistic tapered, pitched 34-inch carbon-fiber 2-blade propeller.
 */
function createPropellerBladeGeometry(bladeLength: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.02, -0.014);
  shape.bezierCurveTo(bladeLength * 0.28, -0.042, bladeLength * 0.72, -0.036, bladeLength, -0.009);
  shape.quadraticCurveTo(bladeLength + 0.012, 0.0, bladeLength, 0.011);
  shape.bezierCurveTo(bladeLength * 0.68, 0.026, bladeLength * 0.28, 0.024, 0.02, 0.014);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.0035,
    bevelEnabled: true,
    bevelThickness: 0.0012,
    bevelSize: 0.0012,
    bevelSegments: 2,
    curveSegments: 16,
  });

  // Apply realistic aerodynamic washout pitch twist along span X
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i) - 0.00175;
    const spanFrac = Math.max(0, Math.min(1, x / bladeLength));
    const pitch = (0.24 - spanFrac * 0.14); // steeper at root, flatter at tip
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    // Rotate cross-section (y, z) so blade lies horizontally in XZ with aerodynamic pitch in Y
    const newY = y * sinP + z * cosP;
    const newZ = y * cosP - z * sinP;
    pos.setXYZ(i, x, newY, newZ);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Helper to connect any two 3D points with a cylindrical carbon/steel strut.
 */
function createCylinderBetween(
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  material: THREE.Material,
  radialSegments = 14,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geom = new THREE.CylinderGeometry(radius, radius, len, radialSegments, 1);
  const mesh = new THREE.Mesh(geom, material);
  mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/* ==========================================================================
   3. MONTAGEM COMPLETA DO DRONE INDUSTRIAL SKYCLEAN / KLAUS + CENA PBR
   ========================================================================== */
export function initKlausDroneHero(canvasEl: HTMLCanvasElement): DroneHeroController | null {
  const stageEl = canvasEl.parentElement;
  if (!stageEl) return null;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();

  // Studio PBR Environment via PMREMGenerator (calibrated environmentIntensity = 0.60 per Three.js r187 guide)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRT = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.60;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 45);
  camera.position.set(0, 1.15, 5.15);
  camera.lookAt(0, -0.06, 0.15);

  // Studio Three-Point + Silver Hair-Rim + Safety Orange Bounce for Dark Obsidian Hero
  const keyLight = new THREE.DirectionalLight(0xFFFBF5, 3.05);
  keyLight.position.set(3.8, 4.8, 3.4);
  scene.add(keyLight);

  const skyRimLight = new THREE.DirectionalLight(0x7DD3FC, 2.45);
  skyRimLight.position.set(-4.0, 2.8, -3.4);
  scene.add(skyRimLight);

  const silverHairLight = new THREE.DirectionalLight(0xF8FAFC, 1.95);
  silverHairLight.position.set(2.2, 4.2, -3.8);
  scene.add(silverHairLight);

  const orangeBounce = new THREE.PointLight(0xF2541B, 2.4, 7.5, 1.5);
  orangeBounce.position.set(1.8, -1.35, 1.8);
  scene.add(orangeBounce);

  const frontFill = new THREE.DirectionalLight(0xE2E8F0, 1.0);
  frontFill.position.set(-1.0, 0.8, 4.2);
  scene.add(frontFill);

  // Disposables tracker
  const disposables: Array<{ dispose: () => void }> = [envRT, pmrem];

  // PBR Materials
  const carbonTex = createCarbonWeaveTextures();
  const canopyTex = createCanopyTopTexture();
  const motorBandTex = createMotorX9BandTexture();
  const rotorBlurTex = createRotorBlurTexture();
  const sprayFanTex = createSprayFanTexture();
  const dropletTex = createDropletSpriteTexture();
  const shadowTex = createContactShadowTexture();
  disposables.push(
    carbonTex.map,
    carbonTex.roughnessMap,
    carbonTex.bumpMap,
    canopyTex,
    motorBandTex,
    rotorBlurTex,
    sprayFanTex,
    dropletTex,
    shadowTex,
  );

  const matCarbon = new THREE.MeshPhysicalMaterial({
    map: carbonTex.map,
    roughnessMap: carbonTex.roughnessMap,
    bumpMap: carbonTex.bumpMap,
    bumpScale: 0.0035,
    metalness: 0.22,
    roughness: 0.36,
    clearcoat: 0.48,
    clearcoatRoughness: 0.26,
  });

  const matCanopyTop = new THREE.MeshPhysicalMaterial({
    map: canopyTex,
    metalness: 0.12,
    roughness: 0.52,
    clearcoat: 0.22,
    clearcoatRoughness: 0.38,
  });

  const matCompositeMatte = new THREE.MeshStandardMaterial({
    color: 0x131820,
    metalness: 0.16,
    roughness: 0.52,
  });

  const matGuardBumper = new THREE.MeshStandardMaterial({
    color: 0x161B23,
    metalness: 0.15,
    roughness: 0.46,
  });

  const matAluminumSilver = new THREE.MeshStandardMaterial({
    color: 0xDCE3EC,
    metalness: 0.88,
    roughness: 0.22,
  });

  const matEscPodGrey = new THREE.MeshStandardMaterial({
    color: 0x9AA5B4,
    metalness: 0.42,
    roughness: 0.36,
  });

  const matCncBlack = new THREE.MeshStandardMaterial({
    color: 0x1B212B,
    metalness: 0.76,
    roughness: 0.28,
  });

  const matBrassNozzle = new THREE.MeshStandardMaterial({
    color: 0xEAB308,
    metalness: 0.86,
    roughness: 0.24,
  });

  const matStainless = new THREE.MeshStandardMaterial({
    color: 0xE2E8F0,
    metalness: 0.92,
    roughness: 0.18,
  });

  const matRubber = new THREE.MeshStandardMaterial({
    color: 0x0B0E12,
    metalness: 0.04,
    roughness: 0.86,
  });

  const matSafetyOrange = new THREE.MeshStandardMaterial({
    color: 0xF2541B,
    emissive: 0xF2541B,
    emissiveIntensity: 0.25,
    metalness: 0.2,
    roughness: 0.32,
  });

  const matFloodLed = new THREE.MeshStandardMaterial({
    color: 0xFFFFFF,
    emissive: 0xE0F2FE,
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });

  const matLedGreen = new THREE.MeshStandardMaterial({
    color: 0x10B981,
    emissive: 0x10B981,
    emissiveIntensity: 2.0,
  });

  const matLedOrange = new THREE.MeshStandardMaterial({
    color: 0xF2541B,
    emissive: 0xF2541B,
    emissiveIntensity: 2.1,
  });

  const matMotorBand = new THREE.MeshStandardMaterial({
    map: motorBandTex,
    metalness: 0.62,
    roughness: 0.3,
  });

  const matLensGlass = new THREE.MeshPhysicalMaterial({
    color: 0x09131E,
    metalness: 0.1,
    roughness: 0.06,
    clearcoat: 1.0,
    ior: 1.52,
  });

  disposables.push(
    matCarbon,
    matCanopyTop,
    matCompositeMatte,
    matGuardBumper,
    matAluminumSilver,
    matEscPodGrey,
    matCncBlack,
    matBrassNozzle,
    matStainless,
    matRubber,
    matSafetyOrange,
    matFloodLed,
    matLedGreen,
    matLedOrange,
    matMotorBand,
    matLensGlass,
  );

  /* ------------------------------------------------------------------------
     HIERARQUIA DO DRONE
     ------------------------------------------------------------------------ */
  const rootStage = new THREE.Group();
  scene.add(rootStage);

  const droneGroup = new THREE.Group();
  rootStage.add(droneGroup);

  // Soft ground shadow plane beneath drone
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 3.2),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.82;
  rootStage.add(shadowPlane);

  // 1. CENTRAL FUSELAGE & MOLDED SKYCLEAN/KLAUS CANOPY
  const canopyBase = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.12, 0.54, 5, 0.045), matCompositeMatte);
  canopyBase.position.set(0, 0.065, 0);
  droneGroup.add(canopyBase);

  const canopyCrown = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.085, 0.48, 5, 0.038), matCompositeMatte);
  canopyCrown.position.set(0, 0.125, -0.01);
  droneGroup.add(canopyCrown);

  // Dedicated top-deck emblem plate so KLAUS / SkyClean crest never repeats on side chamfers
  const canopyTopDecal = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.39), matCanopyTop);
  canopyTopDecal.rotation.x = -Math.PI / 2;
  canopyTopDecal.position.set(0, 0.1685, -0.01);
  droneGroup.add(canopyTopDecal);

  // Twin CNC carbon chassis sandwich plates
  for (const py of [0.005, -0.035]) {
    const plate = new THREE.Mesh(new RoundedBoxGeometry(0.48, 0.012, 0.52, 3, 0.015), matCarbon);
    plate.position.set(0, py, 0);
    droneGroup.add(plate);
  }

  // Front Trapezoidal Avionics Nose Visor (+Z front overhang)
  const noseVisor = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.068, 0.18, 4, 0.022), matCompositeMatte);
  noseVisor.position.set(0, 0.055, 0.30);
  noseVisor.rotation.x = 0.08;
  droneGroup.add(noseVisor);

  // High-Power White LED Facade Floodlight Bar under nose visor
  const floodHousing = new THREE.Mesh(new RoundedBoxGeometry(0.23, 0.036, 0.05, 2, 0.008), matCncBlack);
  floodHousing.position.set(0, 0.008, 0.33);
  droneGroup.add(floodHousing);

  const floodEmitter = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.02, 0.012), matFloodLed);
  floodEmitter.position.set(0, 0.008, 0.354);
  droneGroup.add(floodEmitter);

  // Front FPV Gimbal Camera below floodlight
  const camPod = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.075, 0.085, 3, 0.018), matCncBlack);
  camPod.position.set(0, -0.068, 0.285);
  droneGroup.add(camPod);

  const camBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.03, 20), matAluminumSilver);
  camBarrel.rotation.x = Math.PI / 2;
  camBarrel.position.set(0, -0.068, 0.33);
  droneGroup.add(camBarrel);

  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.01, 20), matLensGlass);
  camLens.rotation.x = Math.PI / 2;
  camLens.position.set(0, -0.068, 0.343);
  droneGroup.add(camLens);

  // Belly Heavy Smart LiPo Battery Cassette
  const batteryPack = new THREE.Mesh(new RoundedBoxGeometry(0.25, 0.135, 0.34, 3, 0.018), matCompositeMatte);
  batteryPack.position.set(0, -0.115, -0.02);
  droneGroup.add(batteryPack);

  // Battery charge indicator LEDs
  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.008, 0.008), matLedGreen);
    led.position.set(-0.036 + i * 0.024, -0.09, 0.151);
    droneGroup.add(led);
  }

  // 2. A-FRAME CARBON TUBULAR LANDING GEAR
  const skidY = -0.44;
  const skidX = 0.28;
  for (const side of [-1, 1]) {
    // Longitudinal horizontal skid runner tube
    const runner = createCylinderBetween(
      new THREE.Vector3(side * skidX, skidY, -0.42),
      new THREE.Vector3(side * skidX, skidY, 0.44),
      0.014,
      matCarbon,
    );
    droneGroup.add(runner);

    // Rubber shock end caps on skids
    for (const zCap of [-0.43, 0.45]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.019, 14, 12), matRubber);
      cap.position.set(side * skidX, skidY, zCap);
      droneGroup.add(cap);
    }

    // Front & rear splayed A-frame leg struts
    const topX = side * 0.185;
    const legFront = createCylinderBetween(
      new THREE.Vector3(topX, -0.04, 0.17),
      new THREE.Vector3(side * skidX, skidY, 0.24),
      0.013,
      matCarbon,
    );
    const legRear = createCylinderBetween(
      new THREE.Vector3(topX, -0.04, -0.17),
      new THREE.Vector3(side * skidX, skidY, -0.24),
      0.013,
      matCarbon,
    );
    const midBrace = createCylinderBetween(
      new THREE.Vector3(
        (topX + side * skidX) * 0.5,
        -0.24,
        0.205,
      ),
      new THREE.Vector3(
        (topX + side * skidX) * 0.5,
        -0.24,
        -0.205,
      ),
      0.009,
      matCarbon,
    );
    droneGroup.add(legFront, legRear, midBrace);
  }

  // 3. FOUR HEAVY-LIFT ARMS (M1..M4) + HOBBYWING X9 MOTORS + 34" CARBON ROTORS
  const armConfigs = [
    { id: 'M1', sx: 1, sz: 1, spinDir: -1, isFront: true },   // Front-Right (+X, +Z)
    { id: 'M2', sx: -1, sz: 1, spinDir: 1, isFront: true },   // Front-Left (-X, +Z)
    { id: 'M3', sx: -1, sz: -1, spinDir: -1, isFront: false }, // Rear-Left (-X, -Z)
    { id: 'M4', sx: 1, sz: -1, spinDir: 1, isFront: false },   // Rear-Right (+X, -Z)
  ];

  const motorDist = 0.62; // X and Z offset -> radial arm reach = 0.877m
  const guardCornerRadius = 0.50; // Rotor radius = 0.43m, safe clearance inside 0.50m corner arc!
  const bladeGeom = createPropellerBladeGeometry(0.425);
  const bumperGeom = createPerforatedCornerBumperGeometry(
    guardCornerRadius,
    THREE.MathUtils.degToRad(94),
    0.108,
    0.016,
    7,
  );
  disposables.push(bladeGeom, bumperGeom);

  const rotors: Array<{ group: THREE.Group; blurDisc: THREE.Mesh; dir: number }> = [];
  const cornerCenters: THREE.Vector3[] = [];

  armConfigs.forEach((cfg) => {
    const mx = cfg.sx * motorDist;
    const mz = cfg.sz * motorDist;
    const mPos = new THREE.Vector3(mx, 0.015, mz);
    cornerCenters.push(mPos);

    const rootPos = new THREE.Vector3(cfg.sx * 0.17, 0.015, cfg.sz * 0.17);
    const armTube = createCylinderBetween(rootPos, mPos, 0.023, matCarbon, 20);
    droneGroup.add(armTube);

    // CNC quick-fold hinge clamp & lever mid-arm (authentic SkyClean detail!)
    const hingePos = rootPos.clone().lerp(mPos, 0.36);
    const armDir = mPos.clone().sub(rootPos).normalize();
    const hingeClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.085, 18), matCncBlack);
    hingeClamp.position.copy(hingePos);
    hingeClamp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), armDir);
    droneGroup.add(hingeClamp);

    // White M1..M4 motor ID collar band near root
    const idTex = createArmIdBandTexture(cfg.id);
    disposables.push(idTex);
    const idMat = new THREE.MeshStandardMaterial({ map: idTex, roughness: 0.4 });
    disposables.push(idMat);
    const idBand = new THREE.Mesh(new THREE.CylinderGeometry(0.0242, 0.0242, 0.052, 18), idMat);
    idBand.position.copy(rootPos.clone().lerp(mPos, 0.17));
    idBand.quaternion.copy(hingeClamp.quaternion);
    droneGroup.add(idBand);

    // Red warning band near motor mount
    const warnBand = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.028, 18), matSafetyOrange);
    warnBand.position.copy(rootPos.clone().lerp(mPos, 0.84));
    warnBand.quaternion.copy(hingeClamp.quaternion);
    droneGroup.add(warnBand);

    // Motor Mount Assembly at (mx, 0.015, mz)
    const podGroup = new THREE.Group();
    podGroup.position.copy(mPos);
    droneGroup.add(podGroup);

    // CNC Silver Motor Mount Collar
    const mountBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.042, 0.048, 24), matAluminumSilver);
    podGroup.add(mountBlock);

    // Sculpted Lower Grey ESC Heatsink Pod + Navigation Strobe LED
    const escPod = new THREE.Mesh(new RoundedBoxGeometry(0.068, 0.058, 0.086, 3, 0.014), matEscPodGrey);
    escPod.position.set(0, -0.048, 0);
    escPod.rotation.y = Math.atan2(mx, mz);
    podGroup.add(escPod);

    const navLed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.014, 16),
      cfg.isFront ? matLedGreen : matLedOrange,
    );
    navLed.position.set(0, -0.08, 0);
    podGroup.add(navLed);

    // Hobbywing X9 Pancake Brushless Motor (Silver Base + Black X9 Stator + Silver Beveled Bell)
    const x9Base = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.046, 0.018, 28), matAluminumSilver);
    x9Base.position.y = 0.032;
    podGroup.add(x9Base);

    const x9Stator = new THREE.Mesh(new THREE.CylinderGeometry(0.061, 0.061, 0.034, 32), matMotorBand);
    x9Stator.position.y = 0.058;
    podGroup.add(x9Stator);

    const x9TopBell = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.061, 0.016, 28), matAluminumSilver);
    x9TopBell.position.y = 0.083;
    podGroup.add(x9TopBell);

    // Spinning Rotor Group (Hub + 2 Tapered 34" Carbon Blades + Motion-Blur Disc)
    const rotorGroup = new THREE.Group();
    rotorGroup.position.y = 0.096;
    rotorGroup.rotation.y = (cfg.sx * 0.7 + cfg.sz * 1.1);
    podGroup.add(rotorGroup);

    const propHub = new THREE.Mesh(new RoundedBoxGeometry(0.095, 0.014, 0.034, 2, 0.005), matCncBlack);
    rotorGroup.add(propHub);
    const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.02, 18), matAluminumSilver);
    centerCap.position.y = 0.008;
    rotorGroup.add(centerCap);

    const blade1 = new THREE.Mesh(bladeGeom, matCarbon);
    if (cfg.spinDir < 0) blade1.scale.z = -1;
    rotorGroup.add(blade1);

    const blade2 = new THREE.Mesh(bladeGeom, matCarbon);
    blade2.rotation.y = Math.PI;
    if (cfg.spinDir < 0) blade2.scale.z = -1;
    rotorGroup.add(blade2);

    const blurMat = new THREE.MeshBasicMaterial({
      map: rotorBlurTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    disposables.push(blurMat);
    const blurDisc = new THREE.Mesh(new THREE.CircleGeometry(0.43, 40), blurMat);
    blurDisc.rotation.x = -Math.PI / 2;
    blurDisc.position.y = 0.004;
    podGroup.add(blurDisc);

    rotors.push({ group: rotorGroup, blurDisc, dir: cfg.spinDir });

    // 4. PERFORATED CORNER SAFETY BUMPER ARC + 4 RADIAL CARBON V-STRUTS
    const outwardAngle = Math.atan2(mz, mx); // +/- 45 deg or +/- 135 deg
    const cornerBumper = new THREE.Mesh(bumperGeom, matGuardBumper);
    cornerBumper.position.set(mx, 0.085, mz);
    // bumperGeom is centered around +X (angle 0) in XZ plane, where theta = xFlat/R -> z = R*sin(theta)
    // Wait: in Three.js rotation.y = -outwardAngle maps local +X (1,0,0) to (cos(outwardAngle), 0, sin(outwardAngle))!
    cornerBumper.rotation.y = -outwardAngle;
    droneGroup.add(cornerBumper);

    // 2 pairs of radial V-struts connecting motor mount collar out to upper & lower rim of perforated bumper
    for (const dAng of [-0.46, 0.46]) {
      const a = outwardAngle + dAng;
      const rimTop = new THREE.Vector3(
        mx + Math.cos(a) * (guardCornerRadius - 0.008),
        0.085 + 0.044,
        mz + Math.sin(a) * (guardCornerRadius - 0.008),
      );
      const rimBot = new THREE.Vector3(
        mx + Math.cos(a) * (guardCornerRadius - 0.008),
        0.085 - 0.044,
        mz + Math.sin(a) * (guardCornerRadius - 0.008),
      );
      const hubOrigin = new THREE.Vector3(mx, 0.005, mz);
      droneGroup.add(
        createCylinderBetween(hubOrigin, rimTop, 0.0055, matCarbon, 8),
        createCylinderBetween(hubOrigin, rimBot, 0.0055, matCarbon, 8),
      );
    }
  });

  // 5. TWIN PARALLEL HORIZONTAL CARBON RAILS CLOSING THE 360° SQUIRCLE PERIMETER CAGE
  // Exact G1 tangent continuity at +/-45 deg +/-45 deg = 0 deg and 90 deg -> outer offset = motorDist + guardCornerRadius!
  const cageYTop = 0.085 + 0.044;
  const cageYBot = 0.085 - 0.044;
  const railOuterOffset = motorDist + guardCornerRadius;
  const railSpanHalf = motorDist;

  for (const ry of [cageYTop, cageYBot]) {
    // Front (+Z) and Rear (-Z) twin rails
    for (const sz of [-1, 1]) {
      droneGroup.add(
        createCylinderBetween(
          new THREE.Vector3(-railSpanHalf, ry, sz * railOuterOffset),
          new THREE.Vector3(railSpanHalf, ry, sz * railOuterOffset),
          0.0075,
          matCarbon,
          10,
        ),
      );
    }
    // Left (-X) and Right (+X) twin rails
    for (const sx of [-1, 1]) {
      droneGroup.add(
        createCylinderBetween(
          new THREE.Vector3(sx * railOuterOffset, ry, -railSpanHalf),
          new THREE.Vector3(sx * railOuterOffset, ry, railSpanHalf),
          0.0075,
          matCarbon,
          10,
        ),
      );
    }
  }

  // 6. ARTICULATED FORWARD HIGH-PRESSURE CARBON SPRAY LANCE + NOZZLE + LAMINAR FAN JET
  const lancePivot = new THREE.Group();
  lancePivot.position.set(0, -0.17, 0.10);
  droneGroup.add(lancePivot);

  // Gimbal servo block
  const lanceServo = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.075, 0.09, 3, 0.012), matCncBlack);
  lancePivot.add(lanceServo);

  // Main 1.42m forward carbon spray lance extending well past front perimeter cage (+Z = 1.48m)
  const lanceEndZ = 1.40;
  const lanceBoom = createCylinderBetween(
    new THREE.Vector3(0, 0, -0.06),
    new THREE.Vector3(0, 0, lanceEndZ),
    0.015,
    matCarbon,
    16,
  );
  lancePivot.add(lanceBoom);

  // High-pressure stainless fluid pipe clamped parallel underneath lance boom
  const fluidPipe = createCylinderBetween(
    new THREE.Vector3(0, -0.022, -0.04),
    new THREE.Vector3(0, -0.018, lanceEndZ - 0.02),
    0.006,
    matStainless,
    12,
  );
  lancePivot.add(fluidPipe);

  // CNC clamps binding fluid pipe to carbon lance boom
  for (const cz of [0.28, 0.65, 1.02, 1.32]) {
    const clamp = new THREE.Mesh(new RoundedBoxGeometry(0.036, 0.046, 0.022, 2, 0.005), matCncBlack);
    clamp.position.set(0, -0.01, cz);
    lancePivot.add(clamp);
  }

  // Brass & Stainless High-Pressure Fan Nozzle Assembly at Lance Tip
  const nozzleCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.045, 18), matStainless);
  nozzleCollar.rotation.x = Math.PI / 2;
  nozzleCollar.position.set(0, -0.006, lanceEndZ + 0.02);
  lancePivot.add(nozzleCollar);

  const brassTip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.038, 6), matBrassNozzle);
  brassTip.rotation.x = Math.PI / 2;
  brassTip.position.set(0, -0.006, lanceEndZ + 0.056);
  lancePivot.add(brassTip);

  // 7. VOLUMETRIC LAMINAR HIGH-PRESSURE FAN SPRAY + MIST PARTICLES
  const sprayGroup = new THREE.Group();
  sprayGroup.position.set(0, -0.006, lanceEndZ + 0.075);
  lancePivot.add(sprayGroup);

  // Trapezoidal 28-degree Flat-Fan Sheet (Horizontal + Crossed Diagonal Sheets for 3D Volume from Every Angle!)
  const fanLen = 1.45;
  const fanNearW = 0.025;
  const fanFarW = 0.86;
  const buildFanSheetGeom = () => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([
      -fanNearW * 0.5, 0, 0,
       fanNearW * 0.5, 0, 0,
       fanFarW * 0.5, -0.06, fanLen,
      -fanFarW * 0.5, -0.06, fanLen,
    ]);
    const uvs = new Float32Array([
      0, 0,
      1, 0,
      1, 1,
      0, 1,
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    return g;
  };

  const fanGeom = buildFanSheetGeom();
  disposables.push(fanGeom);

  const fanMatMain = new THREE.MeshBasicMaterial({
    map: sprayFanTex,
    color: 0xFFFFFF,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
  });
  const fanMatCross = new THREE.MeshBasicMaterial({
    map: sprayFanTex,
    color: 0xE0F2FE,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(fanMatMain, fanMatCross);

  const fanHorizontal = new THREE.Mesh(fanGeom, fanMatMain);
  const fanVertical = new THREE.Mesh(fanGeom, fanMatMain);
  fanVertical.rotation.z = Math.PI / 2;
  fanVertical.scale.x = 0.62;

  const fanDiagA = new THREE.Mesh(fanGeom, fanMatCross);
  fanDiagA.rotation.z = 0.68;
  fanDiagA.scale.x = 0.78;
  const fanDiagB = new THREE.Mesh(fanGeom, fanMatCross);
  fanDiagB.rotation.z = -0.68;
  fanDiagB.scale.x = 0.78;

  // Pressurized open-ended volumetric spray cone right out of the brass nozzle tip
  const coreConeGeom = new THREE.ConeGeometry(0.24, 1.18, 24, 1, true);
  // Cone apex is at +Y/2; shift & rotate so apex sits at (0,0,0) and opens toward +Z
  coreConeGeom.translate(0, -0.59, 0);
  coreConeGeom.rotateX(-Math.PI / 2);
  disposables.push(coreConeGeom);
  const coreConeMat = new THREE.MeshBasicMaterial({
    map: sprayFanTex,
    color: 0xFFFFFF,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(coreConeMat);
  const coreCone = new THREE.Mesh(coreConeGeom, coreConeMat);
  coreCone.scale.set(1.25, 0.65, 1.0);

  sprayGroup.add(fanHorizontal, fanVertical, fanDiagA, fanDiagB, coreCone);

  // Animated High-Velocity Mist / Foam Droplets Stream
  const PARTICLE_COUNT = 150;
  const pPositions = new Float32Array(PARTICLE_COUNT * 3);
  const pSeeds = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pSeeds[i * 3] = Math.random();     // lifecycle phase [0..1]
    pSeeds[i * 3 + 1] = (Math.random() - 0.5) * 2; // horizontal fan spread [-1..1]
    pSeeds[i * 3 + 2] = (Math.random() - 0.5) * 2; // vertical mist spread [-1..1]
  }
  const particleGeom = new THREE.BufferGeometry();
  particleGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  disposables.push(particleGeom);

  const particleMat = new THREE.PointsMaterial({
    map: dropletTex,
    color: 0xFFFFFF,
    size: 0.085,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(particleMat);

  const sprayParticles = new THREE.Points(particleGeom, particleMat);
  sprayGroup.add(sprayParticles);

  // 8. TETHERED HIGH-PRESSURE SUPPLY HOSE DESCENDING TO GROUND PUMP
  const buildHoseGeometry = (swayX: number, swayZ: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.19, 0.04),
      new THREE.Vector3(swayX * 0.25, -0.58, -0.05 + swayZ * 0.2),
      new THREE.Vector3(swayX * 0.65 - 0.08, -1.15, -0.18 + swayZ * 0.5),
      new THREE.Vector3(swayX * 1.1 - 0.18, -1.95, -0.34 + swayZ * 0.9),
    ]);
    return new THREE.TubeGeometry(curve, 22, 0.013, 10, false);
  };
  let hoseGeom = buildHoseGeometry(0, 0);
  const hoseMesh = new THREE.Mesh(hoseGeom, matRubber);
  droneGroup.add(hoseMesh);

  /* ------------------------------------------------------------------------
     4. FÍSICA INTERATIVA: MOUSE + DRAG 360° + SCROLL CHOREOGRAPHY + HUD TELEMETRIA
     ------------------------------------------------------------------------ */
  const hudAlt = document.getElementById('hud-val-alt');
  const hudPress = document.getElementById('hud-val-press');
  const hudMode = document.getElementById('hud-val-mode');

  const setSprayMode = (mode: SprayMode): void => {
    if (mode === 'foam') {
      fanMatMain.color.setHex(0xFFFFFF);
      fanMatMain.opacity = 0.86;
      fanMatCross.color.setHex(0xF8FAFC);
      fanMatCross.opacity = 0.52;
      coreConeMat.color.setHex(0xFFFFFF);
      coreConeMat.opacity = 0.48;
      particleMat.color.setHex(0xFFFFFF);
      particleMat.size = 0.105;
      if (hudMode) hudMode.textContent = 'ESPUMA QUÍMICA';
    } else {
      fanMatMain.color.setHex(0xBAE6FD);
      fanMatMain.opacity = 0.62;
      fanMatCross.color.setHex(0x38BDF8);
      fanMatCross.opacity = 0.46;
      coreConeMat.color.setHex(0x7DD3FC);
      coreConeMat.opacity = 0.38;
      particleMat.color.setHex(0x7DD3FC);
      particleMat.size = 0.075;
      if (hudMode) hudMode.textContent = 'ÁGUA PURA 0 PPM';
    }
  };
  setSprayMode('foam');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // State variables for smooth spring interpolation
  let ptrNormX = 0; // [-1..1]
  let ptrNormY = 0; // [-1..1]
  let smoothPtrX = 0;
  let smoothPtrY = 0;

  let isDragging = false;
  let dragPrevX = 0;
  let dragPrevY = 0;
  let userOrbitYaw = 0;
  let userOrbitPitch = 0;
  let targetOrbitYaw = 0;
  let targetOrbitPitch = 0;

  let scrollTarget = 0; // [0..1] across hero & upper page
  let smoothScroll = 0;
  let isVisible = true;
  let disposed = false;

  // Listen to pointer across the ENTIRE Hero section so moving mouse anywhere over the Hero makes the drone react!
  const heroSection = document.querySelector<HTMLElement>('.hero-section') ?? stageEl;

  const onHeroPointerMove = (e: PointerEvent): void => {
    const rect = heroSection.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      ptrNormX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      ptrNormY = THREE.MathUtils.clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    }
    if (isDragging) {
      const dx = e.clientX - dragPrevX;
      const dy = e.clientY - dragPrevY;
      dragPrevX = e.clientX;
      dragPrevY = e.clientY;
      targetOrbitYaw += dx * 0.011;
      targetOrbitPitch = THREE.MathUtils.clamp(targetOrbitPitch + dy * 0.007, -0.42, 0.48);
    }
  };

  const onHeroPointerLeave = (): void => {
    if (!isDragging) {
      ptrNormX = 0;
      ptrNormY = 0;
    }
  };

  const onCanvasPointerDown = (e: PointerEvent): void => {
    isDragging = true;
    dragPrevX = e.clientX;
    dragPrevY = e.clientY;
    canvasEl.setPointerCapture?.(e.pointerId);
  };

  const onCanvasPointerUp = (e: PointerEvent): void => {
    isDragging = false;
    canvasEl.releasePointerCapture?.(e.pointerId);
  };

  const updateScrollProgress = (): void => {
    const maxScroll = Math.max(480, window.innerHeight * 0.92);
    scrollTarget = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
  };

  heroSection.addEventListener('pointermove', onHeroPointerMove, { passive: true });
  heroSection.addEventListener('pointerleave', onHeroPointerLeave, { passive: true });
  canvasEl.addEventListener('pointerdown', onCanvasPointerDown);
  window.addEventListener('pointerup', onCanvasPointerUp, { passive: true });
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Optional deterministic QA parameters (?auditScroll=0.8&auditYaw=0.9&auditPtrX=0.7&auditMode=water)
  const qs = new URLSearchParams(window.location.search);
  if (qs.has('auditScroll')) {
    scrollTarget = smoothScroll = THREE.MathUtils.clamp(Number(qs.get('auditScroll')) || 0, 0, 1);
  }
  if (qs.has('auditYaw')) {
    targetOrbitYaw = userOrbitYaw = Number(qs.get('auditYaw')) || 0;
  }
  if (qs.has('auditPtrX')) {
    ptrNormX = smoothPtrX = THREE.MathUtils.clamp(Number(qs.get('auditPtrX')) || 0, -1, 1);
  }
  if (qs.get('auditMode') === 'water') {
    setSprayMode('water');
  }

  // ResizeObserver for crisp full-Hero transparent canvas on desktop & stacked open airspace on mobile
  let isFullHeroWide = window.innerWidth > 860;
  let anchorX = 1.32;

  const updateSize = (): void => {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(260, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    isFullHeroWide = window.innerWidth > 860 && w > 860;

    if (isFullHeroWide) {
      // Full-Hero wide canvas: anchor drone in right-half airspace, leaving full center Hero open for spray jet & flight glide!
      camera.position.set(0, 1.14, 5.15);
      camera.lookAt(0, -0.06, 0.16);
      anchorX = THREE.MathUtils.clamp(camera.aspect * 0.60, 0.92, 1.44);
    } else {
      const portraitBoost = camera.aspect < 1.2 ? (1.2 - camera.aspect) * 1.55 : 0;
      camera.position.set(0.05, 1.22, 5.20 + portraitBoost);
      camera.lookAt(-0.05, -0.08, 0.20);
      anchorX = 0.16;
    }
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(updateSize);
  ro.observe(stageEl);
  updateSize();

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(stageEl);
  }

  let lastTime = performance.now();
  let lastHoseUpdate = 0;
  let hudTick = 0;

  function animate(now: number): void {
    if (disposed) return;
    requestAnimationFrame(animate);
    if (!isVisible) {
      lastTime = now;
      return;
    }

    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;
    const t = now * 0.001;

    // Critically damped spring smoothing for pointer, drag orbit & scroll
    const lerpFactor = 1 - Math.exp(-8.5 * dt);
    smoothPtrX += (ptrNormX - smoothPtrX) * lerpFactor;
    smoothPtrY += (ptrNormY - smoothPtrY) * lerpFactor;
    smoothScroll += (scrollTarget - smoothScroll) * (1 - Math.exp(-7.0 * dt));
    userOrbitYaw += (targetOrbitYaw - userOrbitYaw) * lerpFactor;
    userOrbitPitch += (targetOrbitPitch - userOrbitPitch) * lerpFactor;

    // Base showcase angle (-34 deg front-three-quarter view showing nose, 360 cage, X9 motors & forward lance!)
    // As user scrolls (0 -> 1): sweeps across the Hero into active facade-wash attack angle!
    const baseYaw = -0.58 + smoothScroll * 0.94;
    const hoverBobY = prefersReduced ? 0 : Math.sin(t * 1.9) * 0.032 + Math.cos(t * 3.1) * 0.009;
    const hoverMicroRoll = prefersReduced ? 0 : Math.sin(t * 1.45) * 0.015;

    // Aerodynamic flight banking & full-Hero glide toward mouse cursor + scroll trajectory
    const glideXSpan = isFullHeroWide ? 0.36 : 0.15;
    const scrollXSweep = isFullHeroWide ? -0.46 : -0.22;
    const bankRoll = -smoothPtrX * 0.24 + hoverMicroRoll;
    const flightPitch = 0.07 + smoothScroll * 0.15 + smoothPtrY * 0.18 + userOrbitPitch;
    const flightYaw = baseYaw + smoothPtrX * 0.32 + userOrbitYaw;

    droneGroup.position.set(
      anchorX + smoothPtrX * glideXSpan + smoothScroll * scrollXSweep,
      0.10 + hoverBobY + smoothScroll * 0.16 - smoothPtrY * 0.12,
      -0.08 + smoothScroll * 0.34,
    );
    droneGroup.rotation.order = 'YXZ';
    droneGroup.rotation.y = flightYaw;
    droneGroup.rotation.x = flightPitch;
    droneGroup.rotation.z = bankRoll;

    // Articulated forward spray lance counter-stabilizes pitch & aims subtly toward cursor target
    lancePivot.rotation.x = -0.04 - smoothPtrY * 0.09 + smoothScroll * 0.06;
    lancePivot.rotation.y = smoothPtrX * 0.07;

    // Contact shadow tracks drone X/Z & scales with altitude
    shadowPlane.position.x = droneGroup.position.x;
    shadowPlane.position.z = droneGroup.position.z;
    const shadowScale = 1.0 - smoothScroll * 0.18;
    shadowPlane.scale.setScalar(shadowScale);

    // Spin 4 X9 rotors (RPM surges as user scrolls!)
    const rpmSpeed = prefersReduced ? 0 : (32.0 + smoothScroll * 26.0);
    for (const r of rotors) {
      r.group.rotation.y += dt * rpmSpeed * r.dir;
      (r.blurDisc.material as THREE.MeshBasicMaterial).opacity = prefersReduced
        ? 0.25
        : 0.46 + smoothScroll * 0.24;
    }

    // Dynamic High-Pressure Laminar Spray Jet & Droplets Stream
    const jetPressureScale = 0.88 + smoothScroll * 0.34;
    sprayGroup.scale.set(
      0.92 + Math.sin(t * 28.0) * 0.025,
      0.92 + Math.cos(t * 24.0) * 0.025,
      jetPressureScale,
    );

    const posAttr = particleGeom.attributes.position as THREE.BufferAttribute;
    const jetSpeed = prefersReduced ? 0.2 : (1.55 + smoothScroll * 0.85);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let life = (pSeeds[i * 3] + t * jetSpeed + i * 0.013) % 1.0;
      if (prefersReduced) life = pSeeds[i * 3];
      const uSpread = pSeeds[i * 3 + 1];
      const vSpread = pSeeds[i * 3 + 2];
      const zDist = life * fanLen * 1.06;
      const halfWidthAtZ = THREE.MathUtils.lerp(0.012, fanFarW * 0.52, life);
      const gravityDrop = -0.09 * life * life;
      posAttr.setXYZ(
        i,
        uSpread * halfWidthAtZ,
        vSpread * (0.01 + life * 0.09) + gravityDrop,
        zDist,
      );
    }
    posAttr.needsUpdate = true;

    // Subtle tethered hose pendulum sway (throttled to 20Hz so zero GC churn)
    if (!prefersReduced && now - lastHoseUpdate > 50) {
      lastHoseUpdate = now;
      const nextHose = buildHoseGeometry(-bankRoll * 0.55, -flightPitch * 0.35);
      hoseMesh.geometry.dispose();
      hoseMesh.geometry = nextHose;
      hoseGeom = nextHose;
    }

    // Live Telemetry HUD updates with scroll & flight state
    hudTick++;
    if (hudTick % 4 === 0) {
      if (hudAlt) {
        const altMeters = 12.4 + smoothScroll * 21.6 - smoothPtrY * 1.8;
        hudAlt.textContent = `${altMeters.toFixed(1)} m`;
      }
      if (hudPress) {
        const bar = Math.round(165 + smoothScroll * 45);
        hudPress.textContent = `${bar} BAR`;
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  return {
    setSprayMode,
    triggerOrbitPulse: () => {
      targetOrbitYaw += Math.PI * 0.5;
    },
    dispose: () => {
      disposed = true;
      heroSection.removeEventListener('pointermove', onHeroPointerMove);
      heroSection.removeEventListener('pointerleave', onHeroPointerLeave);
      canvasEl.removeEventListener('pointerdown', onCanvasPointerDown);
      window.removeEventListener('pointerup', onCanvasPointerUp);
      window.removeEventListener('scroll', updateScrollProgress);
      ro.disconnect();
      io?.disconnect();
      hoseGeom.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry?.dispose();
        }
      });
      for (const d of disposables) d.dispose();
      renderer.dispose();
    },
  };
}
