import { useEffect, useRef } from 'react';

/**
 * Lightweight interactive Three.js woven silk wave overlay for the hero.
 * Dynamically imports Three.js only when WebGL is supported and reduced motion is not requested,
 * keeping initial bundle fast and respecting accessibility preferences.
 */
export default function HeroFabricCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let animationFrameId = 0;
    let renderer = null;
    let scene = null;
    let disposed = false;
    let cleanupListeners = () => {};

    async function init() {
      const container = containerRef.current;
      if (!container || disposed) return;

      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return;
      }
      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, -1.35, 5.2);
      camera.lookAt(0, 0.1, 0);

      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Woven luxury textile plane (subtle golden wireframe threads + silk shimmer surface)
      const geometry = new THREE.PlaneGeometry(11.5, 6.2, 56, 32);
      const posAttr = geometry.attributes.position;
      const basePositions = new Float32Array(posAttr.array.length);
      basePositions.set(posAttr.array);

      const clothMaterial = new THREE.MeshStandardMaterial({
        color: 0xb89b62,
        emissive: 0x3b1a23,
        emissiveIntensity: 0.45,
        metalness: 0.65,
        roughness: 0.38,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
      });

      const wireMaterial = new THREE.MeshBasicMaterial({
        color: 0xd1ba88,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });

      const clothMesh = new THREE.Mesh(geometry, clothMaterial);
      clothMesh.rotation.x = -0.35;
      clothMesh.position.set(1.1, 0.05, 0);
      scene.add(clothMesh);

      const wireMesh = new THREE.Mesh(geometry, wireMaterial);
      wireMesh.rotation.x = -0.35;
      wireMesh.position.set(1.1, 0.06, 0.01);
      scene.add(wireMesh);

      const ambient = new THREE.AmbientLight(0xf7f4ed, 0.9);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xd1ba88, 1.8);
      keyLight.position.set(3, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x651f32, 1.4);
      rimLight.position.set(-4, -2, 3);
      scene.add(rimLight);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointerMove = (e) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 0.9;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 0.6;
      };

      const onResize = () => {
        if (!containerRef.current || !renderer) return;
        const w = containerRef.current.clientWidth || window.innerWidth;
        const h = containerRef.current.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
      if (resizeObserver && containerRef.current) {
        resizeObserver.observe(containerRef.current);
      }

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      cleanupListeners = () => {
        resizeObserver?.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
      };

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        animationFrameId = requestAnimationFrame(animate);

        const t = clock.getElapsedTime();
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;

        for (let i = 0; i < posAttr.count; i += 1) {
          const idx = i * 3;
          const bx = basePositions[idx];
          const by = basePositions[idx + 1];
          const wave1 = Math.sin(bx * 0.72 + t * 0.75 + pointer.x) * 0.24;
          const wave2 = Math.cos(by * 0.85 - t * 0.55 + pointer.y) * 0.16;
          const fold = Math.sin((bx + by) * 0.48 + t * 0.4) * 0.14;
          posAttr.array[idx + 2] = wave1 + wave2 + fold;
        }
        posAttr.needsUpdate = true;
        geometry.computeVertexNormals();

        clothMesh.rotation.z = pointer.x * 0.06;
        wireMesh.rotation.z = pointer.x * 0.06;

        renderer.render(scene, camera);
      };

      animate();
    }

    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      cleanupListeners();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement?.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
      scene = null;
    };
  }, []);

  return <div ref={containerRef} className="dc-hero-canvas-wrap" aria-hidden="true" />;
}
