/**
 * AMUL PRODUCTIONS - Lightweight 3D Creamy Backdrop (Three.js)
 * -------------------------------------------------------------
 * Renders subtle glossy milk pearls, cream orbs, and red/gold
 * brand-inspired droplets behind the hero showcase with mouse
 * parallax and automatic prefers-reduced-motion fallback.
 */

(function () {
  function initHeroScene() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const container = canvas.parentElement;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power"
      });
    } catch (e) {
      return; // Graceful fallback if WebGL unavailable
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 11;

    // Warm dairy studio lighting
    const ambient = new THREE.AmbientLight(0xfffaf2, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(6, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe31837, 0.75, 25);
    rimLight.position.set(-7, -3, 5);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0xf4b400, 0.45, 22);
    goldLight.position.set(7, 4, 4);
    scene.add(goldLight);

    const group = new THREE.Group();
    scene.add(group);

    // Reusable geometries & glossy creamy materials
    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
    const torusGeo = new THREE.TorusGeometry(0.9, 0.16, 16, 42);

    const materials = [
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.14,
        metalness: 0.02,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xfff3e2,
        roughness: 0.22,
        metalness: 0.0,
        clearcoat: 0.65
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xf7b9c4,
        roughness: 0.24,
        clearcoat: 0.7,
        transparent: true,
        opacity: 0.82
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xc8102e,
        roughness: 0.22,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.78
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0xf4b400,
        roughness: 0.25,
        clearcoat: 0.75,
        transparent: true,
        opacity: 0.68
      })
    ];

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 14 : 26;
    const items = [];

    for (let i = 0; i < count; i++) {
      const mat =
        i % 7 === 0
          ? materials[3]
          : i % 5 === 0
          ? materials[2]
          : i % 9 === 0
          ? materials[4]
          : i % 2 === 0
          ? materials[0]
          : materials[1];

      const isRing = i % 11 === 0;
      const mesh = new THREE.Mesh(isRing ? torusGeo : sphereGeo, mat);

      // Frame the outer edges & right ice-cream pedestal so headline stays crystal clear
      const placeRight = i % 3 !== 0;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.35;
      const radiusX = (isMobile ? 2.4 : 3.2) + Math.random() * (isMobile ? 1.8 : 2.8);
      const radiusY = (isMobile ? 2.6 : 2.8) + Math.random() * 2.2;
      let x = Math.cos(angle) * radiusX;
      let y = Math.sin(angle) * radiusY;
      if (!isMobile && placeRight) {
        x = 2.6 + Math.random() * 5.2;
      } else if (!isMobile) {
        x = -7.6 + Math.random() * 1.9;
      }
      const z = -3.4 + Math.random() * 3.8;

      const scale = isRing
        ? 0.22 + Math.random() * 0.14
        : 0.07 + Math.random() * (i % 4 === 0 ? 0.22 : 0.13);

      mesh.position.set(x, y, z);
      mesh.scale.set(
        scale,
        isRing ? scale : scale * (0.94 + Math.random() * 0.16),
        scale
      );
      if (isRing) {
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      }

      group.add(mesh);
      items.push({
        mesh,
        baseY: y,
        baseX: x,
        speed: 0.4 + Math.random() * 0.85,
        amp: 0.14 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008
      });
    }

    // Subtle pointer parallax
    let targetX = 0;
    let targetY = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      },
      { passive: true }
    );

    const handleResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    window.addEventListener("resize", handleResize);

    // Pause render loop when hero is scrolled out of view
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      group.rotation.y += (targetX * 0.28 - group.rotation.y) * 0.04;
      group.rotation.x += (targetY * 0.2 - group.rotation.x) * 0.04;

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.mesh.position.y = it.baseY + Math.sin(t * it.speed + it.phase) * it.amp;
        it.mesh.position.x =
          it.baseX + Math.cos(t * it.speed * 0.65 + it.phase) * (it.amp * 0.45);
        it.mesh.rotation.x += it.rotSpeed;
        it.mesh.rotation.y += it.rotSpeed * 1.2;
      }

      renderer.render(scene, camera);
    }
    animate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroScene);
  } else {
    initHeroScene();
  }
})();
