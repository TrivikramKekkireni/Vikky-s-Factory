import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Box, ChevronDown, ChevronUp, RotateCw, ShoppingBag, Sparkles } from "lucide-react";

const HERO_PRESETS = {
  moisturizer: {
    id: 2,
    key: "moisturizer",
    kind: "jar",
    label: "Cloud Nine Moisturizer",
    eyebrow: "SIGNATURE CREAM JAR",
    volume: "50 ML · 1.7 FL OZ",
    price: 32,
    bodyColor: "#ece2d8",
    lidColor: "#d9b99b",
    collarColor: "#c8a36a",
    creamColor: "#f7efe6",
    labelBg: "#f6f1ea",
    labelAccent: "#9c7d63",
    swatch: "#e5cbb5",
    glowColor: "#e9d2be",
    tagText: "CERAMIDES · SQUALANE",
    badge: "01",
    caption: "Whipped barrier cream revealed as the lid lifts"
  },
  serum: {
    id: 3,
    key: "serum",
    kind: "dropper",
    label: "Sunday Glow Serum",
    eyebrow: "GLASS DROPPER BOTTLE",
    volume: "30 ML · 1.0 FL OZ",
    price: 38,
    bodyColor: "#d8a24a",
    lidColor: "#efe9dc",
    collarColor: "#c9a45f",
    creamColor: "#e8a838",
    labelBg: "#f6f2e8",
    labelAccent: "#b48436",
    swatch: "#e2bf73",
    glowColor: "#f0dfa8",
    tagText: "VITAMIN C · NIACINAMIDE",
    badge: "02",
    caption: "Glass pipette rises smoothly with a glowing serum drop"
  },
  cleanser: {
    id: 1,
    key: "cleanser",
    kind: "pump",
    label: "Dew Drop Cleanser",
    eyebrow: "FROSTED PUMP BOTTLE",
    volume: "150 ML · 5.0 FL OZ",
    price: 24,
    bodyColor: "#cad8c8",
    lidColor: "#f3efe6",
    collarColor: "#788f79",
    creamColor: "#eef5ee",
    labelBg: "#f4f6f0",
    labelAccent: "#4d6b53",
    swatch: "#bdd0ba",
    glowColor: "#d6e5d4",
    tagText: "OAT EXTRACT · ALOE",
    badge: "03",
    caption: "Unlock the pump collar to see the frosted internal stem"
  },
  mask: {
    id: 5,
    key: "mask",
    kind: "jar",
    label: "Velvet Clay Detox Mask",
    eyebrow: "APOTHECARY MASK JAR",
    volume: "75 ML · 2.5 FL OZ",
    price: 34,
    bodyColor: "#dfc3bd",
    lidColor: "#f2ebe3",
    collarColor: "#b48774",
    creamColor: "#d9a9a0",
    labelBg: "#f8f2ef",
    labelAccent: "#9c685e",
    swatch: "#d6aaa2",
    glowColor: "#ecd6d1",
    tagText: "ROSE KAOLIN · HIBISCUS",
    badge: "04",
    caption: "Rose kaolin botanical mask swirled inside matte ceramic"
  }
};

export const HERO_PRODUCT_LIST = Object.values(HERO_PRESETS);

function makeLabelTexture(preset) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = preset.labelBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top & bottom hairlines
  ctx.fillStyle = preset.labelAccent;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, 28, canvas.width, 2);
  ctx.fillRect(0, canvas.height - 30, canvas.width, 2);
  ctx.globalAlpha = 1;

  // Front label centered at x = 512
  const cx = 512;
  ctx.textAlign = "center";
  ctx.fillStyle = preset.labelAccent;
  ctx.font = "600 18px 'DM Sans', system-ui, sans-serif";
  ctx.fillText("V I K K Y ' S   F A C T O R Y", cx, 118);

  ctx.fillStyle = "#c88e69";
  ctx.font = "34px serif";
  ctx.fillText("✳", cx, 168);

  ctx.fillStyle = "#263b32";
  ctx.font = "500 54px 'Playfair Display', Georgia, serif";
  const words = preset.label.split(" ");
  if (words.length >= 3) {
    ctx.fillText(words.slice(0, 2).join(" "), cx, 245);
    ctx.font = "italic 500 50px 'Playfair Display', Georgia, serif";
    ctx.fillText(words.slice(2).join(" "), cx, 305);
  } else {
    ctx.fillText(preset.label, cx, 265);
  }

  ctx.fillStyle = "#69796c";
  ctx.font = "600 16px 'DM Sans', system-ui, sans-serif";
  ctx.fillText(preset.tagText, cx, 372);

  ctx.fillStyle = preset.labelAccent;
  ctx.font = "500 16px 'DM Sans', system-ui, sans-serif";
  ctx.fillText(`${preset.volume}  ·  SMALL BATCH`, cx, 424);

  // Back side details (wraps around to x = 0 / 1024 seam)
  const drawBackPanel = (bx) => {
    ctx.textAlign = "center";
    ctx.fillStyle = preset.labelAccent;
    ctx.font = "700 15px 'DM Sans', system-ui, sans-serif";
    ctx.fillText("BOTANICAL RITUAL", bx, 130);

    ctx.fillStyle = "#263b32";
    ctx.font = "italic 24px 'Playfair Display', Georgia, serif";
    ctx.fillText("Kind to skin, always.", bx, 182);

    ctx.fillStyle = "#6b786d";
    ctx.font = "500 15px 'DM Sans', system-ui, sans-serif";
    ctx.fillText("FORMULATED IN SMALL BATCHES", bx, 250);
    ctx.fillText("DERMATOLOGIST TESTED · VEGAN", bx, 280);
    ctx.fillText("CRUELTY FREE · REFILLABLE", bx, 310);

    ctx.strokeStyle = preset.labelAccent;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 64, 348, 128, 48);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#263b32";
    ctx.font = "700 16px 'DM Sans', system-ui, sans-serif";
    ctx.fillText(`LAB № ${preset.badge}`, bx, 378);
  };

  drawBackPanel(100);
  drawBackPanel(924);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function makeStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#f5f1e8");

  const warmPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10),
    new THREE.MeshBasicMaterial({ color: "#fff8ee", side: THREE.DoubleSide })
  );
  warmPanel.position.set(-7, 6, 7);
  warmPanel.lookAt(0, 0, 0);
  envScene.add(warmPanel);

  const coolPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshBasicMaterial({ color: "#e5eee4", side: THREE.DoubleSide })
  );
  coolPanel.position.set(8, 3, 5);
  coolPanel.lookAt(0, 0, 0);
  envScene.add(coolPanel);

  const topPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide })
  );
  topPanel.position.set(0, 10, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 8),
    new THREE.MeshBasicMaterial({ color: "#f8dfc4", side: THREE.DoubleSide })
  );
  rimPanel.position.set(0, 2, -9);
  envScene.add(rimPanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT;
}

function buildProductModel(preset) {
  const root = new THREE.Group();
  const baseGroup = new THREE.Group();
  const lidGroup = new THREE.Group();
  const fxGroup = new THREE.Group();
  const labelTexture = makeLabelTexture(preset);
  const disposables = [labelTexture];

  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: preset.bodyColor,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.45,
    clearcoatRoughness: 0.24
  });

  const lidMat = new THREE.MeshPhysicalMaterial({
    color: preset.lidColor,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: preset.collarColor,
    roughness: 0.22,
    metalness: 0.88
  });

  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTexture,
    roughness: 0.62,
    metalness: 0.0
  });

  disposables.push(ceramicMat, lidMat, goldMat, labelMat);

  let openConfig = { liftY: 1.55, tiltX: -0.22, twistY: 0.9, fxRise: 0.85 };

  if (preset.kind === "jar") {
    // Base jar profile via LatheGeometry for smooth luxury rounded shoulder
    const pts = [
      new THREE.Vector2(0.0, -0.92),
      new THREE.Vector2(1.06, -0.92),
      new THREE.Vector2(1.24, -0.82),
      new THREE.Vector2(1.30, -0.58),
      new THREE.Vector2(1.30, 0.40),
      new THREE.Vector2(1.20, 0.55),
      new THREE.Vector2(1.08, 0.58),
      new THREE.Vector2(1.08, 0.72),
      new THREE.Vector2(0.95, 0.72),
      new THREE.Vector2(0.95, 0.30)
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 64);
    const bodyMesh = new THREE.Mesh(bodyGeo, ceramicMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    baseGroup.add(bodyMesh);
    disposables.push(bodyGeo);

    // Metallic rim collar & threads
    const collarGeo = new THREE.TorusGeometry(1.08, 0.045, 20, 64);
    const collar = new THREE.Mesh(collarGeo, goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.58;
    baseGroup.add(collar);
    disposables.push(collarGeo);

    const threadGeo = new THREE.TorusGeometry(1.07, 0.022, 12, 64);
    const thread = new THREE.Mesh(threadGeo, goldMat);
    thread.rotation.x = Math.PI / 2;
    thread.position.y = 0.67;
    baseGroup.add(thread);
    disposables.push(threadGeo);

    // Wrap-around editorial label (front facing +Z)
    const labelGeo = new THREE.CylinderGeometry(1.306, 1.306, 0.86, 64, 1, true);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.10;
    labelMesh.rotation.y = Math.PI;
    baseGroup.add(labelMesh);
    disposables.push(labelGeo);

    // Inner whipped cream dome visible when lid opens!
    const creamMat = new THREE.MeshPhysicalMaterial({
      color: preset.creamColor,
      roughness: 0.16,
      metalness: 0.0,
      clearcoat: 0.78,
      clearcoatRoughness: 0.12
    });
    const creamBaseGeo = new THREE.CylinderGeometry(0.96, 0.96, 0.16, 48);
    const creamBase = new THREE.Mesh(creamBaseGeo, creamMat);
    creamBase.position.y = 0.50;
    baseGroup.add(creamBase);

    const swirlGeo = new THREE.SphereGeometry(0.62, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const swirl = new THREE.Mesh(swirlGeo, creamMat);
    swirl.position.y = 0.36;
    swirl.scale.set(1.22, 0.58, 1.22);
    baseGroup.add(swirl);

    // Sculpted swirl peak inside cream
    const peakGeo = new THREE.ConeGeometry(0.28, 0.34, 32);
    const peak = new THREE.Mesh(peakGeo, creamMat);
    peak.position.set(0.06, 0.70, 0.04);
    peak.rotation.z = -0.35;
    peak.rotation.x = 0.18;
    baseGroup.add(peak);
    disposables.push(creamMat, creamBaseGeo, swirlGeo, peakGeo);

    // Lid group
    const lidBodyGeo = new THREE.CylinderGeometry(1.22, 1.25, 0.46, 64);
    const lidBody = new THREE.Mesh(lidBodyGeo, lidMat);
    lidBody.position.y = 0.80;
    lidBody.castShadow = true;
    lidGroup.add(lidBody);

    const lidTopGeo = new THREE.TorusGeometry(1.16, 0.075, 20, 64);
    const lidTop = new THREE.Mesh(lidTopGeo, lidMat);
    lidTop.rotation.x = Math.PI / 2;
    lidTop.position.y = 1.00;
    lidGroup.add(lidTop);

    const lidSealGeo = new THREE.CylinderGeometry(1.12, 1.12, 0.04, 64);
    const lidSeal = new THREE.Mesh(lidSealGeo, goldMat);
    lidSeal.position.y = 1.06;
    lidGroup.add(lidSeal);

    const lidTrimGeo = new THREE.TorusGeometry(1.24, 0.025, 14, 64);
    const lidTrim = new THREE.Mesh(lidTrimGeo, goldMat);
    lidTrim.rotation.x = Math.PI / 2;
    lidTrim.position.y = 0.58;
    lidGroup.add(lidTrim);
    disposables.push(lidBodyGeo, lidTopGeo, lidSealGeo, lidTrimGeo);

    // Embossed botanical emblem on top of lid
    const capEmblemGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.015, 40);
    const capEmblem = new THREE.Mesh(capEmblemGeo, lidMat);
    capEmblem.position.y = 1.078;
    lidGroup.add(capEmblem);
    disposables.push(capEmblemGeo);

    // Floating pearl droplets that rise when opened
    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: preset.creamColor,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.25,
      clearcoat: 1.0
    });
    const dropletGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const positions = [
      [-0.55, 0.78, 0.35, 0.9],
      [0.48, 0.88, 0.22, 1.1],
      [0.12, 0.98, -0.45, 0.72],
      [-0.25, 0.86, -0.35, 0.65],
      [0.62, 0.74, -0.22, 0.55]
    ];
    positions.forEach(([x, y, z, s], i) => {
      const m = new THREE.Mesh(dropletGeo, dropletMat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { baseY: y, phase: i * 1.35, baseScale: s };
      fxGroup.add(m);
    });
    disposables.push(dropletMat, dropletGeo);

    openConfig = { liftY: 1.48, tiltX: -0.26, twistY: 0.95, fxRise: 0.7 };
  } else if (preset.kind === "dropper") {
    // Glass outer bottle
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#d49a43",
      roughness: 0.09,
      metalness: 0.0,
      transmission: 0.62,
      thickness: 0.65,
      ior: 1.48,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92
    });
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: "#e6a735",
      roughness: 0.06,
      metalness: 0.04,
      emissive: "#a06614",
      emissiveIntensity: 0.16,
      clearcoat: 0.9
    });
    disposables.push(glassMat, liquidMat);

    const pts = [
      new THREE.Vector2(0.0, -1.18),
      new THREE.Vector2(0.72, -1.18),
      new THREE.Vector2(0.84, -1.06),
      new THREE.Vector2(0.86, -0.92),
      new THREE.Vector2(0.86, 0.30),
      new THREE.Vector2(0.78, 0.56),
      new THREE.Vector2(0.42, 0.78),
      new THREE.Vector2(0.36, 0.88),
      new THREE.Vector2(0.36, 1.08),
      new THREE.Vector2(0.28, 1.08)
    ];
    const bottleGeo = new THREE.LatheGeometry(pts, 64);
    const bottle = new THREE.Mesh(bottleGeo, glassMat);
    bottle.castShadow = true;
    baseGroup.add(bottle);

    const liquidGeo = new THREE.CylinderGeometry(0.74, 0.74, 1.24, 48);
    const liquid = new THREE.Mesh(liquidGeo, liquidMat);
    liquid.position.y = -0.46;
    baseGroup.add(liquid);

    const neckCollarGeo = new THREE.CylinderGeometry(0.39, 0.40, 0.16, 48);
    const neckCollar = new THREE.Mesh(neckCollarGeo, goldMat);
    neckCollar.position.y = 0.92;
    baseGroup.add(neckCollar);

    const labelGeo = new THREE.CylinderGeometry(0.868, 0.868, 1.05, 64, 1, true);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.34;
    labelMesh.rotation.y = Math.PI;
    baseGroup.add(labelMesh);
    disposables.push(bottleGeo, liquidGeo, neckCollarGeo, labelGeo);

    // Dropper assembly (rises up when opened!)
    const collarCapGeo = new THREE.CylinderGeometry(0.43, 0.44, 0.34, 48);
    const collarCap = new THREE.Mesh(collarCapGeo, goldMat);
    collarCap.position.y = 1.08;
    lidGroup.add(collarCap);

    const bulbGeo = new THREE.CapsuleGeometry(0.22, 0.32, 16, 32);
    const bulb = new THREE.Mesh(bulbGeo, lidMat);
    bulb.position.y = 1.48;
    lidGroup.add(bulb);

    // Glass pipette tube descending into the bottle
    const pipetteMat = new THREE.MeshPhysicalMaterial({
      color: "#fff8eb",
      roughness: 0.06,
      transmission: 0.78,
      ior: 1.5,
      transparent: true,
      opacity: 0.72
    });
    const pipetteGeo = new THREE.CylinderGeometry(0.085, 0.055, 1.42, 24);
    const pipette = new THREE.Mesh(pipetteGeo, pipetteMat);
    pipette.position.y = 0.24;
    lidGroup.add(pipette);

    // Serum inside pipette tip
    const innerDropGeo = new THREE.CylinderGeometry(0.05, 0.032, 0.56, 20);
    const innerDrop = new THREE.Mesh(innerDropGeo, liquidMat);
    innerDrop.position.y = -0.18;
    lidGroup.add(innerDrop);

    // Hanging golden drop forming at the pipette tip
    const tipDropGeo = new THREE.SphereGeometry(0.088, 24, 24);
    const tipDrop = new THREE.Mesh(tipDropGeo, liquidMat);
    tipDrop.position.y = -0.56;
    tipDrop.scale.set(0.85, 1.25, 0.85);
    lidGroup.add(tipDrop);

    disposables.push(collarCapGeo, bulbGeo, pipetteMat, pipetteGeo, innerDropGeo, tipDropGeo);

    // Shimmering serum droplets rising around neck
    const orbGeo = new THREE.SphereGeometry(0.068, 20, 20);
    const orbs = [
      [-0.45, 1.0, 0.25, 0.9],
      [0.42, 1.15, -0.2, 1.0],
      [0.2, 0.92, 0.42, 0.7],
      [-0.25, 1.22, -0.35, 0.6]
    ];
    orbs.forEach(([x, y, z, s], i) => {
      const m = new THREE.Mesh(orbGeo, liquidMat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { baseY: y, phase: i * 1.6, baseScale: s };
      fxGroup.add(m);
    });
    disposables.push(orbGeo);

    openConfig = { liftY: 1.56, tiltX: -0.14, twistY: 1.2, fxRise: 0.45 };
  } else {
    // Sculpted pump cleanser bottle
    const pts = [
      new THREE.Vector2(0.0, -1.24),
      new THREE.Vector2(0.76, -1.24),
      new THREE.Vector2(0.90, -1.12),
      new THREE.Vector2(0.92, 0.56),
      new THREE.Vector2(0.84, 0.78),
      new THREE.Vector2(0.42, 0.92),
      new THREE.Vector2(0.38, 1.02)
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 64);
    const body = new THREE.Mesh(bodyGeo, ceramicMat);
    body.castShadow = true;
    body.receiveShadow = true;
    baseGroup.add(body);

    const neckGeo = new THREE.CylinderGeometry(0.41, 0.43, 0.22, 48);
    const neck = new THREE.Mesh(neckGeo, goldMat);
    neck.position.y = 1.02;
    baseGroup.add(neck);

    const labelGeo = new THREE.CylinderGeometry(0.928, 0.928, 1.25, 64, 1, true);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.32;
    labelMesh.rotation.y = Math.PI;
    baseGroup.add(labelMesh);
    disposables.push(bodyGeo, neckGeo, labelGeo);

    // Pump collar + inner stem + angled spout
    const pumpCollarGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.26, 48);
    const pumpCollar = new THREE.Mesh(pumpCollarGeo, lidMat);
    pumpCollar.position.y = 1.15;
    lidGroup.add(pumpCollar);

    const stemGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.95, 28);
    const stem = new THREE.Mesh(stemGeo, goldMat);
    stem.position.y = 0.92;
    lidGroup.add(stem);

    const headGeo = new THREE.CylinderGeometry(0.28, 0.30, 0.24, 36);
    const head = new THREE.Mesh(headGeo, lidMat);
    head.position.y = 1.52;
    lidGroup.add(head);

    const spoutGeo = new THREE.BoxGeometry(0.22, 0.11, 0.68);
    const spout = new THREE.Mesh(spoutGeo, lidMat);
    spout.position.set(0, 1.52, 0.38);
    spout.rotation.x = 0.12;
    lidGroup.add(spout);
    disposables.push(pumpCollarGeo, stemGeo, headGeo, spoutGeo);

    // Translucent cleanser dew bubbles rising when unlocked
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: "#e6f2e8",
      roughness: 0.05,
      transmission: 0.72,
      ior: 1.38,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85
    });
    const bubbleGeo = new THREE.SphereGeometry(0.095, 24, 24);
    const bubbles = [
      [0.08, 1.25, 0.72, 1.1],
      [-0.25, 1.18, 0.55, 0.75],
      [0.34, 1.35, 0.48, 0.62],
      [-0.08, 1.48, 0.82, 0.5],
      [0.42, 1.10, 0.18, 0.85]
    ];
    bubbles.forEach(([x, y, z, s], i) => {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { baseY: y, phase: i * 1.15, baseScale: s };
      fxGroup.add(m);
    });
    disposables.push(bubbleMat, bubbleGeo);

    openConfig = { liftY: 1.05, tiltX: -0.06, twistY: 0.75, fxRise: 0.55 };
  }

  // Travertine circular pedestal disc floating gently beneath vessel
  const pedestalMat = new THREE.MeshStandardMaterial({
    color: "#ece5da",
    roughness: 0.84,
    metalness: 0.02
  });
  const pedestalGeo = new THREE.CylinderGeometry(1.78, 1.92, 0.24, 64);
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestal.position.y = preset.kind === "jar" ? -1.16 : -1.42;
  pedestal.receiveShadow = true;
  root.add(pedestal);

  const ringGeo = new THREE.TorusGeometry(1.88, 0.014, 14, 80);
  const ring = new THREE.Mesh(ringGeo, goldMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = preset.kind === "jar" ? -1.035 : -1.295;
  root.add(ring);

  // Subtle ambient halo orbit ring for 3D depth
  const orbitRingMat = new THREE.MeshStandardMaterial({
    color: preset.collarColor,
    roughness: 0.35,
    metalness: 0.65,
    transparent: true,
    opacity: 0.38
  });
  const orbitRingGeo = new THREE.TorusGeometry(2.18, 0.01, 12, 96);
  const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
  orbitRing.rotation.x = Math.PI * 0.44;
  orbitRing.rotation.y = 0.25;
  orbitRing.position.y = -0.15;
  root.add(orbitRing);

  disposables.push(pedestalMat, pedestalGeo, ringGeo, orbitRingMat, orbitRingGeo);

  root.add(baseGroup);
  root.add(lidGroup);
  root.add(fxGroup);

  return { root, baseGroup, lidGroup, fxGroup, orbitRing, openConfig, disposables };
}

export default function Hero3DProduct({
  activeKey = "moisturizer",
  onSelectKey,
  onAddProduct,
  onInspectProduct,
  compact = false,
  showControls = true
}) {
  const wrapRef = useRef(null);
  const canvasHostRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const [openPercent, setOpenPercent] = useState(18);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [manualOpen, setManualOpen] = useState(null); // null = cursor driven, 0 = closed, 1 = open

  // Mutable animation refs (no React re-renders per frame!)
  const targetRotYRef = useRef(-0.28);
  const currentRotYRef = useRef(-0.28);
  const targetTiltXRef = useRef(0.06);
  const currentTiltXRef = useRef(0.06);
  const targetOpenRef = useRef(0.18);
  const currentOpenRef = useRef(0.18);
  const manualOpenRef = useRef(null);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragBaseRotRef = useRef(0);
  const lastUiSyncRef = useRef(0);
  const modelApiRef = useRef(null);
  const sceneRef = useRef(null);

  const preset = HERO_PRESETS[activeKey] || HERO_PRESETS.moisturizer;

  useEffect(() => {
    manualOpenRef.current = manualOpen;
    if (manualOpen !== null) {
      targetOpenRef.current = manualOpen;
    }
  }, [manualOpen]);

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 520, host.clientHeight || 520);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const envRT = makeStudioEnv(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, (host.clientWidth || 520) / (host.clientHeight || 520), 0.1, 100);
    camera.position.set(0, 0.88, compact ? 6.9 : 6.7);
    camera.lookAt(0, 0.1, 0);

    // Studio three-point lighting
    const hemi = new THREE.HemisphereLight("#fffdf8", "#d7e0d2", 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight("#fff6ea", 1.85);
    key.position.set(-4.5, 6.2, 5.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 6;
    scene.add(key);

    const fill = new THREE.DirectionalLight("#dce8dc", 0.72);
    fill.position.set(5.2, 2.0, 3.0);
    scene.add(fill);

    const rim = new THREE.DirectionalLight("#f0cba4", 1.1);
    rim.position.set(0.5, 3.5, -5.5);
    scene.add(rim);

    // Build initial product
    const initialModel = buildProductModel(HERO_PRESETS[activeKey] || HERO_PRESETS.moisturizer);
    scene.add(initialModel.root);
    modelApiRef.current = initialModel;

    // Resize observer
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || !rect.width || !rect.height) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height);
    });
    ro.observe(host);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth damped interpolation
      currentRotYRef.current += (targetRotYRef.current - currentRotYRef.current) * 0.085;
      currentTiltXRef.current += (targetTiltXRef.current - currentTiltXRef.current) * 0.075;
      currentOpenRef.current += (targetOpenRef.current - currentOpenRef.current) * 0.095;

      const api = modelApiRef.current;
      if (api) {
        const openVal = Math.max(0, Math.min(1, currentOpenRef.current));
        const breatheY = Math.sin(t * 1.45) * 0.065;

        // Whole vessel rotates left/right with cursor + gentle tilt
        api.root.rotation.y = currentRotYRef.current;
        api.root.rotation.x = currentTiltXRef.current;
        api.root.position.y = breatheY;

        // Lid smoothly unscrews, lifts UP, and tilts back as cursor moves UP!
        api.lidGroup.position.y = openVal * api.openConfig.liftY;
        api.lidGroup.position.z = -openVal * 0.16;
        api.lidGroup.rotation.x = openVal * api.openConfig.tiltX;
        api.lidGroup.rotation.y = openVal * api.openConfig.twistY;

        // Ambient floating droplets/bubbles emerge when product opens
        api.fxGroup.children.forEach((child) => {
          const { baseY, phase, baseScale } = child.userData;
          const pop = THREE.MathUtils.smoothstep(openVal, 0.08, 0.72);
          child.visible = pop > 0.02;
          child.scale.setScalar(baseScale * pop * (0.9 + 0.14 * Math.sin(t * 2.2 + phase)));
          child.position.y = baseY + pop * api.openConfig.fxRise + Math.sin(t * 2.0 + phase) * 0.09;
        });

        // Subtle orbit ring rotation
        api.orbitRing.rotation.z = t * 0.22;
        api.orbitRing.position.y = -0.15 + openVal * 0.18;

        // Throttled UI readout update
        if (performance.now() - lastUiSyncRef.current > 80) {
          lastUiSyncRef.current = performance.now();
          setOpenPercent(Math.round(openVal * 100));
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (modelApiRef.current) {
        scene.remove(modelApiRef.current.root);
        modelApiRef.current.disposables.forEach((d) => d.dispose?.());
      }
      envRT.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact]);

  // Swap 3D model when activeKey changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (modelApiRef.current) {
      scene.remove(modelApiRef.current.root);
      modelApiRef.current.disposables.forEach((d) => d.dispose?.());
    }
    const nextModel = buildProductModel(HERO_PRESETS[activeKey] || HERO_PRESETS.moisturizer);
    scene.add(nextModel.root);
    modelApiRef.current = nextModel;
  }, [activeKey]);

  // Global mouse move handler on the parent hero section / window so moving cursor anywhere across the home hero smoothly rotates AND opens/closes!
  useEffect(() => {
    const handlePointerMove = (e) => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      // Only respond when hero stage is reasonably visible on screen
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (draggingRef.current) {
        const dx = e.clientX - dragStartXRef.current;
        targetRotYRef.current = dragBaseRotRef.current + dx * 0.012;
        return;
      }

      // Normalize X across full viewport width -> left (-1) to right (+1) rotates vessel
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetRotYRef.current = nx * Math.PI * 0.92;

      // Normalize Y across viewport height -> UP (0) = OPEN (1.0), DOWN (1) = CLOSED (0.0)
      const ny = Math.max(0, Math.min(1, e.clientY / Math.max(window.innerHeight, 1)));
      const openRatio = Math.max(0, Math.min(1, 1 - ny * 1.18 + 0.08));

      targetTiltXRef.current = (ny - 0.5) * 0.24;

      if (manualOpenRef.current === null) {
        targetOpenRef.current = openRatio;
      }
      if (!hasInteracted) setHasInteracted(true);
    };

    const handlePointerUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [hasInteracted]);

  const handleDragStart = (e) => {
    draggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragBaseRotRef.current = targetRotYRef.current;
    setHasInteracted(true);
  };

  const toggleManualOpen = () => {
    setHasInteracted(true);
    if (manualOpen === null) {
      setManualOpen(openPercent > 50 ? 0 : 1);
    } else if (manualOpen === 1) {
      setManualOpen(0);
    } else {
      setManualOpen(1);
    }
  };

  const returnToCursorControl = () => {
    setManualOpen(null);
  };

  const isOpen = openPercent >= 45;

  return (
    <div
      ref={wrapRef}
      className={`hero3d-stage ${compact ? "compact" : ""}`}
      style={{ "--stage-glow": preset.glowColor }}
    >
      <div className="hero3d-aurora" aria-hidden="true" />
      <div className="hero3d-grid-floor" aria-hidden="true" />

      {/* Top HUD: live open/close indicator + manual toggle */}
      <div className="hero3d-hud-top">
        <div className="hero3d-badge">
          <Sparkles size={13} />
          <span>INTERACTIVE 3D</span>
        </div>
        <button
          type="button"
          className={`hero3d-status-pill ${isOpen ? "open" : ""}`}
          onClick={toggleManualOpen}
          title="Click to toggle Open / Close, or move cursor up / down"
        >
          {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          <span>{isOpen ? `OPEN · ${openPercent}%` : `SEALED · ${openPercent}%`}</span>
          <i className="hero3d-status-bar"><em style={{ width: `${openPercent}%` }} /></i>
        </button>
      </div>

      {/* Live WebGL 3D Canvas */}
      <div
        className="hero3d-canvas-wrap"
        onPointerDown={handleDragStart}
        role="img"
        aria-label={`Interactive 3D model of ${preset.label}. Move cursor left or right to rotate, up or down to open or close.`}
      >
        {webglOk ? (
          <div ref={canvasHostRef} className="hero3d-canvas-host" />
        ) : (
          <div className="hero3d-fallback">
            <Box size={40} />
            <strong>{preset.label}</strong>
            <span>3D preview requires WebGL</span>
          </div>
        )}
      </div>

      {/* Floating gentle hint */}
      <div className={`hero3d-gesture-hint ${hasInteracted ? "subtle" : ""}`}>
        <span><RotateCw size={12} /> Move left/right to rotate</span>
        <span className="hint-dot">·</span>
        <span>Move up/down to {isOpen ? "close" : "open"}</span>
        {manualOpen !== null && (
          <button type="button" className="hint-reset" onClick={returnToCursorControl}>
            Resume cursor
          </button>
        )}
      </div>

      {/* Bottom floating control bar */}
      {showControls && (
        <div className="hero3d-hud-bottom">
          <div className="hero3d-switcher" role="tablist" aria-label="Choose 3D product">
            {HERO_PRODUCT_LIST.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={activeKey === item.key}
                className={`hero3d-swatch-btn ${activeKey === item.key ? "active" : ""}`}
                onClick={() => {
                  onSelectKey?.(item.key);
                  setManualOpen(null);
                }}
              >
                <span className="swatch-dot" style={{ background: item.swatch }} />
                <span className="swatch-label">{item.label.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          <div className="hero3d-active-meta">
            <button
              type="button"
              className="hero3d-meta-title"
              onClick={() => onInspectProduct?.(preset.id)}
            >
              <small>{preset.eyebrow}</small>
              <strong>{preset.label}</strong>
            </button>
            <button
              type="button"
              className="hero3d-add-btn"
              onClick={() => onAddProduct?.(preset.id)}
              aria-label={`Add ${preset.label} to bag`}
            >
              <ShoppingBag size={14} />
              <span>${preset.price}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
