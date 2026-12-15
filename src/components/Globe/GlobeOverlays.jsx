'use client';

import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { CATEGORIES } from './globeData';

export const GLOBE_RADIUS = 2;
export const MARKER_RADIUS = GLOBE_RADIUS * 1.035;

/* Convert lat/lng to a 3D position on the sphere (matches equirectangular UV mapping). */
export function latLngToVector3(lat, lng, radius = MARKER_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Builds Three.js marker spheres, soft halos, and wide screen-space arcs
 * directly into a THREE.Group without depending on @react-three/fiber.
 */
export function buildGlobeOverlays({ events, connections, resolution }) {
  const root = new THREE.Group();
  const coreGeometry = new THREE.SphereGeometry(0.022, 12, 12);
  const haloGeometry = new THREE.SphereGeometry(0.036, 12, 12);

  const byId = {};
  for (const ev of events) {
    byId[ev.id] = ev;
  }

  const markerEntries = [];
  const arcEntries = [];
  const lineMaterials = [];
  const disposableGeometries = [coreGeometry, haloGeometry];
  const disposableMaterials = [];

  for (const event of events) {
    const colorHex = CATEGORIES[event.category]?.color || '#ffffff';
    const position = latLngToVector3(event.lat, event.lng);

    const markerGroup = new THREE.Group();
    markerGroup.position.copy(position);

    const coreMaterial = new THREE.MeshBasicMaterial({ color: colorHex });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreMesh.userData.event = event;

    // Slightly larger invisible hit target so markers are easy to hover and click
    const hitMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const hitMesh = new THREE.Mesh(haloGeometry, hitMaterial);
    hitMesh.scale.setScalar(1.35);
    hitMesh.userData.event = event;

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeometry, haloMaterial);

    disposableMaterials.push(coreMaterial, hitMaterial, haloMaterial);

    markerGroup.add(coreMesh);
    markerGroup.add(haloMesh);
    markerGroup.add(hitMesh);
    root.add(markerGroup);

    markerEntries.push({
      id: event.id,
      category: event.category,
      group: markerGroup,
      coreMesh,
      hitMesh,
    });
  }

  const resX = resolution?.width || 800;
  const resY = resolution?.height || 600;

  for (const conn of connections) {
    const fromEvent = byId[conn.from];
    const toEvent = byId[conn.to];
    if (!fromEvent || !toEvent) continue;

    const colorHex = CATEGORIES[conn.category]?.color || '#ffffff';
    const start = latLngToVector3(fromEvent.lat, fromEvent.lng);
    const end = latLngToVector3(toEvent.lat, toEvent.lng);
    const dist = start.distanceTo(end);
    const mid = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(MARKER_RADIUS + dist * 0.28);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(48);
    const positions = [];
    for (const p of pts) {
      positions.push(p.x, p.y, p.z);
    }

    const lineGeo = new LineGeometry();
    lineGeo.setPositions(positions);

    const lineMat = new LineMaterial({
      color: new THREE.Color(colorHex).getHex(),
      linewidth: 1.4,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      resolution: new THREE.Vector2(resX, resY),
    });

    const line = new Line2(lineGeo, lineMat);
    line.computeLineDistances();
    root.add(line);

    disposableGeometries.push(lineGeo);
    disposableMaterials.push(lineMat);
    lineMaterials.push(lineMat);

    arcEntries.push({
      category: conn.category,
      line,
    });
  }

  return {
    group: root,
    markerEntries,
    arcEntries,
    setHiddenCategories(hiddenSet) {
      for (const m of markerEntries) {
        m.group.visible = !hiddenSet.has(m.category);
      }
      for (const a of arcEntries) {
        a.line.visible = !hiddenSet.has(a.category);
      }
    },
    getInteractiveMeshes() {
      const meshes = [];
      for (const m of markerEntries) {
        if (m.group.visible) {
          meshes.push(m.hitMesh);
        }
      }
      return meshes;
    },
    updateResolution(width, height) {
      for (const mat of lineMaterials) {
        mat.resolution.set(width, height);
      }
    },
    updatePulse(elapsedTime, hoveredId) {
      const idleScale = 1 + Math.sin(elapsedTime * 2.5) * 0.15;
      for (const m of markerEntries) {
        if (!m.group.visible) continue;
        m.coreMesh.scale.setScalar(m.id === hoveredId ? 1.8 : idleScale);
      }
    },
    dispose() {
      for (const g of disposableGeometries) g.dispose();
      for (const m of disposableMaterials) m.dispose();
    },
  };
}
