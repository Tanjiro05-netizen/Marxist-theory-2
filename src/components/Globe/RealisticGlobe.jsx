'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { supabase } from '../../supabaseClient';
import { GLOBE_EVENTS, GLOBE_CONNECTIONS, CATEGORIES, matchLocation } from './globeData';
import { GLOBE_RADIUS, buildGlobeOverlaysGroup, disposeObject3D } from './GlobeOverlays';
import * as s from './Globe.css.ts';

const TEXTURE_BASE = '/textures/earth';

function createStarfield(count = 6000) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const r = 120 + Math.random() * 180;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.75,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

function createAtmosphereMesh() {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(0x3366ff) },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPosition = position;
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
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64), material);
  mesh.scale.setScalar(1.15);
  return mesh;
}

/* ── Main exported component (vanilla Three.js — no R3F reconciler dependency) ── */
const RealisticGlobe = () => {
  const canvasWrapRef = useRef(null);
  const sceneStateRef = useRef(null);
  const hoveredIdRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [webglError, setWebglError] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hiddenCategories, setHiddenCategories] = useState(() => new Set());
  const [timelineData, setTimelineData] = useState({ events: [], connections: [] });

  useEffect(() => {
    hoveredIdRef.current = hovered?.id || null;
  }, [hovered]);

  /* Fetch timeline events from Supabase and place them via the gazetteer */
  useEffect(() => {
    let cancelled = false;
    async function fetchTimeline() {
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
      for (let i = 0; i < events.length - 1; i += 1) {
        if (events[i].lat === events[i + 1].lat && events[i].lng === events[i + 1].lng) continue;
        connections.push({ from: events[i].id, to: events[i + 1].id, category: 'timeline' });
      }
      setTimelineData({ events, connections });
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

  /* Mount Three.js scene once */
  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      console.error('WebGL unavailable for RealisticGlobe:', err);
      setWebglError('WebGL is not available in this browser.');
      setLoaded(true);
      return undefined;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x08090d, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08090d);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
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

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(-5, 0, 3);
    scene.add(dirLight);

    const starfield = createStarfield(6000);
    scene.add(starfield);

    /* Axial tilt group */
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(23.5);
    scene.add(tiltGroup);

    const rotatingGroup = new THREE.Group();
    tiltGroup.add(rotatingGroup);

    /* Earth mesh */
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 128, 128);
    const earthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1b2b44),
      roughness: 0.8,
      metalness: 0.1,
      bumpScale: 0.05,
      displacementScale: 0.055,
      emissive: new THREE.Color(0xffaa44),
      emissiveIntensity: 1.2,
    });
    earthMat.onBeforeCompile = (shader) => {
      shader.uniforms.sunDirection = { value: new THREE.Vector3(-5, 0, 3).normalize() };
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float sunDot = dot(normalize(vNormal), sunDirection);
        float dayMix = smoothstep(-0.15, 0.15, sunDot);
        totalEmissiveRadiance *= dayMix;
        diffuseColor.rgb *= mix(0.05, 1.0, dayMix);
        `
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vNormal = normalize(normalMatrix * normal);
        `
      );
    };
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    rotatingGroup.add(earthMesh);

    /* Clouds mesh */
    const cloudsGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const cloudsMat = new THREE.MeshStandardMaterial({
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat);
    cloudsMesh.scale.setScalar(1.045);
    cloudsMesh.visible = false;
    tiltGroup.add(cloudsMesh);

    /* Atmosphere glow */
    const atmosphereMesh = createAtmosphereMesh();
    tiltGroup.add(atmosphereMesh);

    /* Load textures progressively so the canvas renders immediately */
    const loadedTextures = [];
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 1);
    let disposed = false;

    const loadTex = (filename, { srgb = false, onLoad } = {}) => {
      loader.load(
        `${TEXTURE_BASE}/${filename}`,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAniso;
          loadedTextures.push(tex);
          onLoad(tex);
        },
        undefined,
        () => {
          /* Ignore optional texture load failure so globe never crashes */
        }
      );
    };

    loadTex('2k_earth_daymap.jpg', {
      srgb: true,
      onLoad: (tex) => {
        earthMat.color.setHex(0xffffff);
        earthMat.map = tex;
        earthMat.needsUpdate = true;
        setLoaded(true);
      },
    });
    loadTex('2k_earth_normal_map.png', {
      onLoad: (tex) => {
        earthMat.bumpMap = tex;
        earthMat.needsUpdate = true;
      },
    });
    loadTex('2k_earth_specular_map.png', {
      onLoad: (tex) => {
        earthMat.roughnessMap = tex;
        earthMat.needsUpdate = true;
      },
    });
    loadTex('2k_earth_nightmap.jpg', {
      srgb: true,
      onLoad: (tex) => {
        earthMat.emissiveMap = tex;
        earthMat.needsUpdate = true;
      },
    });
    loadTex('earth_topology.png', {
      onLoad: (tex) => {
        earthMat.displacementMap = tex;
        earthMat.needsUpdate = true;
      },
    });
    loadTex('2k_earth_clouds.jpg', {
      srgb: true,
      onLoad: (tex) => {
        cloudsMat.map = tex;
        cloudsMat.needsUpdate = true;
        cloudsMesh.visible = true;
      },
    });

    /* Shared geometries for markers */
    const markerGeo = new THREE.SphereGeometry(0.022, 12, 12);
    const haloGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const hitGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const sharedGeometries = new Set([markerGeo, haloGeo, hitGeo]);

    const state = {
      rotatingGroup,
      overlaysGroup: null,
      markerMeshes: [],
      hitTargets: [],
      markerGeo,
      haloGeo,
      hitGeo,
      sharedGeometries,
    };
    sceneStateRef.current = state;

    /* Pointer picking via raycaster */
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = null;

    const pickMarker = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(state.hitTargets, false);
      return hits.length > 0 ? hits[0].object.userData.event : null;
    };

    const handlePointerMove = (e) => {
      const ev = pickMarker(e.clientX, e.clientY);
      renderer.domElement.style.cursor = ev ? 'pointer' : 'grab';
      setHovered((prev) => (prev?.id === ev?.id ? prev : ev));
    };

    const handlePointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e) => {
      if (!pointerDownPos) return;
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      pointerDownPos = null;
      if (dx * dx + dy * dy > 25) return; // drag, not click
      const ev = pickMarker(e.clientX, e.clientY);
      setSelected(ev || null);
    };

    const handlePointerLeave = () => {
      renderer.domElement.style.cursor = '';
      setHovered(null);
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    /* Resize handling */
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    /* Animation loop */
    const clock = new THREE.Clock();
    let frameId = 0;

    // Show scene immediately even if daymap texture takes a beat on slow networks
    const fallbackLoadedTimer = setTimeout(() => setLoaded(true), 600);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.elapsedTime;

      rotatingGroup.rotation.y += delta * 0.02;
      cloudsMesh.rotation.y += delta * 0.065;

      const activeHoverId = hoveredIdRef.current;
      const pulseBase = 1 + Math.sin(elapsed * 2.5) * 0.15;
      for (const dot of state.markerMeshes) {
        const isHov = activeHoverId && dot.userData.event?.id === activeHoverId;
        dot.scale.setScalar(isHov ? 1.8 : pulseBase);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      clearTimeout(fallbackLoadedTimer);
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      controls.dispose();

      if (state.overlaysGroup) {
        rotatingGroup.remove(state.overlaysGroup);
        disposeObject3D(state.overlaysGroup, sharedGeometries);
      }
      markerGeo.dispose();
      haloGeo.dispose();
      hitGeo.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudsGeo.dispose();
      cloudsMat.dispose();
      atmosphereMesh.geometry.dispose();
      atmosphereMesh.material.dispose();
      starfield.geometry.dispose();
      starfield.material.dispose();
      loadedTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneStateRef.current = null;
    };
  }, []);

  /* Rebuild markers & arcs whenever events or category filters change */
  useEffect(() => {
    const state = sceneStateRef.current;
    if (!state) return;

    if (state.overlaysGroup) {
      state.rotatingGroup.remove(state.overlaysGroup);
      disposeObject3D(state.overlaysGroup, state.sharedGeometries);
    }

    const built = buildGlobeOverlaysGroup({
      events: allEvents,
      connections: allConnections,
      hiddenCategories,
      markerGeo: state.markerGeo,
      haloGeo: state.haloGeo,
      hitGeo: state.hitGeo,
    });

    state.overlaysGroup = built.group;
    state.markerMeshes = built.markerMeshes;
    state.hitTargets = built.hitTargets;
    state.rotatingGroup.add(built.group);
  }, [allEvents, allConnections, hiddenCategories]);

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
        <div ref={canvasWrapRef} className={s.canvasWrap} />
      )}

      {/* Category legend / filter */}
      <div className={s.legend}>
        {Object.entries(CATEGORIES).map(([key, cat]) => (
          <button
            key={key}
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
