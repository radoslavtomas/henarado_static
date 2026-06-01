import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function easeOutCirc(x) {
  return Math.sqrt(1 - Math.pow(x - 1, 4));
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

export function initScene(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const spinner = container.querySelector('.model-spinner');

  if (!isWebGLAvailable()) {
    if (spinner) spinner.style.display = 'none';
    const fallback = document.createElement('div');
    fallback.className = 'model-fallback';
    fallback.textContent = '🧱';
    fallback.style.cssText = 'font-size:6rem;display:flex;align-items:center;justify-content:center;height:100%;opacity:0.7;';
    container.appendChild(fallback);
    return;
  }

  const scW = container.clientWidth;
  const scH = container.clientHeight;

  // Renderer — allow software-rendered WebGL (SwiftShader) when GPU is unavailable
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    failIfMajorPerformanceCaveat: false,
    powerPreference: 'default'
  });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(scW, scH);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  // Scene
  const scene = new THREE.Scene();

  // Camera
  const scale = scH * 0.00005 + 1.5;
  const camera = new THREE.OrthographicCamera(
    -scale, scale, scale, -scale, 0.001, 5000
  );
  const target = new THREE.Vector3(-0.1, 1.3, 0);
  const initialCameraPosition = new THREE.Vector3(
    20 * Math.sin(0.4 * Math.PI),
    10,
    20 * Math.cos(0.2 * Math.PI)
  );
  camera.position.copy(initialCameraPosition);
  camera.lookAt(target);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xcccccc, Math.PI);
  scene.add(ambientLight);

  // Controls
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.autoRotate = true;
  controls.target = target;

  // Load model
  const loader = new GLTFLoader();
  loader.load(
    'assets/lego.glb',
    (gltf) => {
      const obj = gltf.scene;
      obj.position.set(0, 0, 0);
      obj.receiveShadow = false;
      obj.castShadow = false;
      scene.add(obj);

      if (spinner) spinner.style.display = 'none';
      animate();
    },
    undefined,
    (error) => {
      console.error('Error loading model:', error);
      if (spinner) spinner.textContent = '⚠️';
    }
  );

  // Animation
  let req = null;
  let frame = 0;

  function animate() {
    req = requestAnimationFrame(animate);
    frame = frame <= 100 ? frame + 1 : frame;

    if (frame <= 100) {
      const p = initialCameraPosition;
      const rotSpeed = -easeOutCirc(frame / 120) * Math.PI * 20.5;

      camera.position.y = 9;
      camera.position.x = p.x * Math.cos(rotSpeed) + p.z * Math.sin(rotSpeed);
      camera.position.z = p.z * Math.cos(rotSpeed) - p.x * Math.sin(rotSpeed);
      camera.lookAt(target);
    } else {
      controls.update();
    }

    renderer.render(scene, camera);
  }

  // Resize handler
  function onResize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h);
  }

  window.addEventListener('resize', onResize);

  // Cleanup (not called in static page, but available)
  return () => {
    cancelAnimationFrame(req);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}
