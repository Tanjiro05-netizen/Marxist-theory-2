import * as THREE from 'three';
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

/* Recursively dispose geometries and materials owned by a Three.js group. */
export function disposeObject3D(root, sharedGeometries = new Set()) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry && !sharedGeometries.has(obj.geometry)) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m?.dispose?.());
      } else {
        obj.material.dispose?.();
      }
    }
  });
}

/**
 * Build a Three.js Group containing all visible event markers and arcs.
 * Returns { group, markerMeshes, hitTargets } for animation & raycasting.
 */
export function buildGlobeOverlaysGroup({
  events,
  connections,
  hiddenCategories,
  markerGeo,
  haloGeo,
  hitGeo,
}) {
  const group = new THREE.Group();
  const markerMeshes = [];
  const hitTargets = [];

  const byId = new Map();
  for (const ev of events) {
    byId.set(ev.id, ev);
  }

  const materialCache = new Map();
  const getMarkerMat = (color) => {
    const key = `m:${color}`;
    if (!materialCache.has(key)) {
      materialCache.set(key, new THREE.MeshBasicMaterial({ color }));
    }
    return materialCache.get(key);
  };
  const getHaloMat = (color) => {
    const key = `h:${color}`;
    if (!materialCache.has(key)) {
      materialCache.set(
        key,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.25,
          depthWrite: false,
        })
      );
    }
    return materialCache.get(key);
  };
  const getLineMat = (color) => {
    const key = `l:${color}`;
    if (!materialCache.has(key)) {
      materialCache.set(
        key,
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.65,
        })
      );
    }
    return materialCache.get(key);
  };

  const hitMat = new THREE.MeshBasicMaterial({ visible: false });

  for (const event of events) {
    if (hiddenCategories.has(event.category)) continue;
    const color = CATEGORIES[event.category]?.color || '#ffffff';
    const position = latLngToVector3(event.lat, event.lng);

    const holder = new THREE.Group();
    holder.position.copy(position);

    const dot = new THREE.Mesh(markerGeo, getMarkerMat(color));
    dot.userData = { event };
    holder.add(dot);
    markerMeshes.push(dot);

    const halo = new THREE.Mesh(haloGeo, getHaloMat(color));
    holder.add(halo);

    // Slightly larger invisible sphere so small markers are easy to hover/click.
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { event, dot };
    holder.add(hitMesh);
    hitTargets.push(hitMesh);

    group.add(holder);
  }

  for (const conn of connections) {
    if (hiddenCategories.has(conn.category)) continue;
    const fromEvent = byId.get(conn.from);
    const toEvent = byId.get(conn.to);
    if (!fromEvent || !toEvent) continue;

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
    const points = curve.getPoints(48);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const color = CATEGORIES[conn.category]?.color || '#ffffff';
    const line = new THREE.Line(geometry, getLineMat(color));
    group.add(line);
  }

  return { group, markerMeshes, hitTargets };
}
