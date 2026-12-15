'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { supabase } from '../../supabaseClient';
import { GLOBE_EVENTS, GLOBE_CONNECTIONS, CATEGORIES, matchLocation } from './globeData';
import { buildGlobeOverlays, GLOBE_RADIUS } from './GlobeOverlays';
import * as s from './Globe.css.ts';

const TEXTURE_BASE = '/textures/earth';

function createStarfield({ radius = 300, depth = 60, count = 18000, factor = 7 } = {}) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  let r = radius + depth;
  const increment = depth / count;

  for (let i = 0; i < count; i++) {
    r -= increment * Math.random();
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    sizes[i] = (0.5 + 0.5 * Math.random()) * factor;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      pixelRatio: { value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2) },
    },
    vertexShader: `
      attribute float size;
      uniform float pixelRatio;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * pixelRatio * (180.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        float alpha = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 1.8) * 0.85;
        gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
      }
    `,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });

  const points = new THREE.Points(geometry, material);
  return {
    points,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

function createAtmosphere() {
  const geometry = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(0x3366ff) },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      void main() {
        float base = clamp(0.75 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
        float intensity = pow(base, 4.0);
        gl_FragColor = vec4(glowColor, 1.0) * intensity;
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.setScalar(1.15);
  return {
    mesh,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

const RealisticGlobe = () => {
  const canvasHostRef = useRef(null);
  const overlaysRef = useRef(null);
  const rotatingGroupRef = useRef(null);
  const hiddenCategoriesRef = useRef(new Set());
  const hoveredIdRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [webglError, setWebglError] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hiddenCategories, setHiddenCategories] = useState(() => new Set());
  const [timelineData, setTimelineData] = useState({ events: [], connections: [] });

  /* Fetch timeline events from Supabase and place them via the gazetteer */
  useEffect(() => {
    let cancelled = false;
    async function fetchTimeline() {
      try {
        const { data, error } = await supabase
          .from('timeline_events')
          .select('id, title, description, year, location, category')
          .order('year', { ascending: true });
        if (cancelled || error || !data) return;

        const events = [];
        for (const ev of data) {
          const coords = matchLocation(ev.location);
          if (!coords) continue;
          events.push({
            id: `tl-${ev.id}`,
            name: ev.title,
            lat: coords[0],
            lng: coords[1],
            year: ev.year,
            category: 'timeline',
            description: ev.description || ev.location,
          });
        }
        const connections = [];
        for (let i = 0; i < events.length - 1; i++) {
          if (events[i].lat === events[i + 1].lat && events[i].lng === events[i + 1].lng) continue;
          connections.push({ from: events[i].id, to: events[i + 1].id, category: 'timeline' });
        }
        setTimelineData({ events, connections });
      } catch (err) {
        console.warn('Timeline globe events fetch skipped:', err);
      }
    }
    fetchTimeline();
    return () => {
      cancelled = true;
    };
  }, []);

  const allEvents = useMemo(
    () => [...GLOBE_EVENTS, ...timelineData.events],
    [timelineData.events]
  );
  const allConnections = useMemo(
    () => [...GLOBE_CONNECTIONS, ...timelineData.connections],
    [timelineData.connections]
  );

  /* Initialize pure Three.js scene (immune to Next.js 15 / React 19 reconciler mismatches) */
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (err) {
      console.error('WebGL initialization failed:', err);
      setWebglError('WebGL is unavailable in this browser environment.');
      setLoaded(true);
      return undefined;
    }

    const initialW = Math.max(1, host.clientWidth || 800);
    const initialH = Math.max(1, host.clientHeight || 600);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#08090d');

    const camera = new THREE.PerspectiveCamera(45, initialW / initialH, 0.1, 1000);
    camera.position.set(0, 1.5, 5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.6;
    controls.maxDistance = 12;
    controls.rotateSpeed = 0.5;
    controls.zoomSpeed = 0.8;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const sunPosition = new THREE.Vector3(-5, 0, 3);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.2);
    directionalLight.position.copy(sunPosition);
    scene.add(directionalLight);

    const starfield = createStarfield();
    scene.add(starfield.points);

    // Axial tilt group (23.5 deg)
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(23.5);
    scene.add(tiltGroup);

    const rotatingGroup = new THREE.Group();
    rotatingGroupRef.current = rotatingGroup;
    tiltGroup.add(rotatingGroup);

    // Earth sphere + day/night terminator shader
    const earthGeometry = new THREE.SphereGeometry(GLOBE_RADIUS, 160, 160);
    const earthMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xffffff),
      bumpScale: 0.05,
      displacementScale: 0.055,
      roughness: 0.8,
      metalness: 0.1,
      emissive: new THREE.Color(0xffaa44),
      emissiveIntensity: 1.2,
    });
    earthMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.sunDirection = { value: sunPosition.clone().normalize() };
      shader.vertexShader =
        'varying vec3 vWorldNormal;\n' +
        shader.vertexShader.replace(
          '#include <beginnormal_vertex>',
          `
          #include <beginnormal_vertex>
          vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
          `
        );
      shader.fragmentShader =
        'uniform vec3 sunDirection;\nvarying vec3 vWorldNormal;\n' +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `
          #include <emissivemap_fragment>
          float sunDot = dot(normalize(vWorldNormal), sunDirection);
          float dayMix = smoothstep(-0.18, 0.22, sunDot);
          totalEmissiveRadiance *= (1.0 - dayMix);
          diffuseColor.rgb *= mix(0.08, 1.0, dayMix);
          `
        );
    };
    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    rotatingGroup.add(earthMesh);

    // Cloud layer
    const cloudsGeometry = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const cloudsMaterial = new THREE.MeshStandardMaterial({
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    cloudsMesh.scale.setScalar(1.045);
    tiltGroup.add(cloudsMesh);

    // Fresnel atmosphere halo
    const atmosphere = createAtmosphere();
    tiltGroup.add(atmosphere.mesh);

    // Load 2K Earth textures asynchronously
    let disposed = false;
    const loadedTextures = [];
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const loadTex = (url, isSRGB = false) =>
      new Promise((resolve) => {
        loader.load(
          url,
          (tex) => {
            if (disposed) {
              tex.dispose();
              resolve(null);
              return;
            }
            if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = maxAniso;
            loadedTextures.push(tex);
            resolve(tex);
          },
          undefined,
          (err) => {
            console.warn('Failed to load globe texture:', url, err);
            resolve(null);
          }
        );
      });

    Promise.all([
      loadTex(`${TEXTURE_BASE}/2k_earth_daymap.jpg`, true),
      loadTex(`${TEXTURE_BASE}/2k_earth_normal_map.png`, false),
      loadTex(`${TEXTURE_BASE}/2k_earth_specular_map.png`, false),
      loadTex(`${TEXTURE_BASE}/2k_earth_nightmap.jpg`, true),
      loadTex(`${TEXTURE_BASE}/earth_topology.png`, false),
      loadTex(`${TEXTURE_BASE}/2k_earth_clouds.jpg`, true),
    ]).then(([dayMap, bumpMap, specMap, nightMap, topoMap, cloudsMap]) => {
      if (disposed) return;
      if (dayMap) earthMaterial.map = dayMap;
      if (bumpMap) earthMaterial.bumpMap = bumpMap;
      if (specMap) earthMaterial.roughnessMap = specMap;
      if (nightMap) earthMaterial.emissiveMap = nightMap;
      if (topoMap) earthMaterial.displacementMap = topoMap;
      earthMaterial.needsUpdate = true;

      if (cloudsMap) {
        cloudsMaterial.map = cloudsMap;
        cloudsMaterial.needsUpdate = true;
      }
      setLoaded(true);
    });

    // Pointer raycasting for marker hover & click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = null;

    const pickEventAt = (clientX, clientY) => {
      const ov = overlaysRef.current;
      if (!ov) return null;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(ov.getInteractiveMeshes(), false);
      return hits.length > 0 ? hits[0].object.userData.event || null : null;
    };

    const onPointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
      if (!hoveredIdRef.current) {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const onPointerMove = (e) => {
      const hitEvent = pickEventAt(e.clientX, e.clientY);
      const nextId = hitEvent ? hitEvent.id : null;
      if (nextId !== hoveredIdRef.current) {
        hoveredIdRef.current = nextId;
        setHovered(hitEvent);
      }
      if (hitEvent) {
        renderer.domElement.style.cursor = 'pointer';
      } else if (!downPos) {
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e) => {
      const wasClick =
        downPos && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 6;
      downPos = null;
      if (wasClick) {
        const hitEvent = pickEventAt(e.clientX, e.clientY);
        setSelected(hitEvent);
      }
      renderer.domElement.style.cursor = hoveredIdRef.current ? 'pointer' : 'grab';
    };

    const onPointerLeave = () => {
      downPos = null;
      if (hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        setHovered(null);
      }
      renderer.domElement.style.cursor = 'grab';
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    // Responsive container sizing
    const handleResize = () => {
      if (disposed || !host) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      overlaysRef.current?.updateResolution(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(host);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      if (disposed) return;
      const delta = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      rotatingGroup.rotation.y += delta * 0.02;
      cloudsMesh.rotation.y += delta * 0.065;
      overlaysRef.current?.updatePulse(elapsed, hoveredIdRef.current);

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      controls.dispose();

      if (overlaysRef.current) {
        rotatingGroup.remove(overlaysRef.current.group);
        overlaysRef.current.dispose();
        overlaysRef.current = null;
      }
      rotatingGroupRef.current = null;

      earthGeometry.dispose();
      earthMaterial.dispose();
      cloudsGeometry.dispose();
      cloudsMaterial.dispose();
      atmosphere.dispose();
      starfield.dispose();
      for (const tex of loadedTextures) tex.dispose();

      renderer.dispose();
      if (domEl.parentNode === host) {
        host.removeChild(domEl);
      }
    };
  }, []);

  /* Rebuild markers & arcs whenever events/connections update */
  useEffect(() => {
    const rotatingGroup = rotatingGroupRef.current;
    const host = canvasHostRef.current;
    if (!rotatingGroup) return undefined;

    if (overlaysRef.current) {
      rotatingGroup.remove(overlaysRef.current.group);
      overlaysRef.current.dispose();
      overlaysRef.current = null;
    }

    const built = buildGlobeOverlays({
      events: allEvents,
      connections: allConnections,
      resolution: {
        width: Math.max(1, host?.clientWidth || 800),
        height: Math.max(1, host?.clientHeight || 600),
      },
    });
    built.setHiddenCategories(hiddenCategoriesRef.current);
    rotatingGroup.add(built.group);
    overlaysRef.current = built;

    return undefined;
  }, [allEvents, allConnections]);

  /* Sync category filter visibility instantly without rebuilding meshes */
  useEffect(() => {
    hiddenCategoriesRef.current = hiddenCategories;
    overlaysRef.current?.setHiddenCategories(hiddenCategories);
  }, [hiddenCategories]);

  const toggleCategory = (cat) => {
    setHiddenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const activeEvent = hovered || selected;

  return (
    <div className={s.globeContainer}>
      {!loaded && (
        <div className={s.loadingWrap}>
          <div className={s.spinner} />
          <span className={s.loadingText}>Loading Earth textures…</span>
        </div>
      )}
      {webglError ? (
        <div className={s.loadingWrap}>
          <span className={s.loadingText}>{webglError}</span>
        </div>
      ) : (
        <div ref={canvasHostRef} className={s.canvasWrap} />
      )}

      {/* Category legend / filter */}
      <div className={s.legend}>
        {Object.entries(CATEGORIES).map(([key, cat]) => (
          <button
            key={key}
            type="button"
            className={`${s.legendItem} ${hiddenCategories.has(key) ? s.legendItemDisabled : ''}`}
            onClick={() => toggleCategory(key)}
          >
            <span className={s.legendDot} style={{ background: cat.color }} />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Event info panel */}
      {activeEvent && (
        <div className={s.infoPanel}>
          <div
            className={s.infoCategory}
            style={{ color: CATEGORIES[activeEvent.category]?.color }}
          >
            {CATEGORIES[activeEvent.category]?.label}
          </div>
          <div className={s.infoTitle}>
            {activeEvent.name}
            <span className={s.infoYear}>{activeEvent.year}</span>
          </div>
          <p className={s.infoDesc}>{activeEvent.description}</p>
        </div>
      )}
    </div>
  );
};

export default RealisticGlobe;
