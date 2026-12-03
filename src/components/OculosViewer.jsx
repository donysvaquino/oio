import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL_URL = `${import.meta.env.BASE_URL}models/oio-oculos.glb`;

export default function OculosViewer({ onReady, onInteract }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return undefined; // sem WebGL: a imagem de fallback continua visível
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xffffff, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    const canvas = renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Modelo 3D interativo dos óculos OIO. Arraste para girar; use as setas do teclado para girar.");
    canvas.tabIndex = 0;
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.55;
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(-3, 4, 5);
    const rim = new THREE.DirectionalLight(0xcfe6ff, 0.8);
    rim.position.set(4, 2, -4);
    scene.add(key, rim);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(2.2, 1.1, 4.4);
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false; // não sequestra a rolagem da página
    controls.rotateSpeed = 0.9;
    controls.minPolarAngle = Math.PI * 0.33; // evita ver de cima/baixo demais
    controls.maxPolarAngle = Math.PI * 0.58;
    canvas.style.touchAction = "pan-y"; // no celular, o gesto vertical continua rolando a página

    const holder = new THREE.Group(); // flutuar + balançar
    const spin = new THREE.Group();   // giro pelo teclado
    holder.add(spin);
    scene.add(holder);

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // distância que mantém o modelo inteiro no quadro em qualquer ângulo
      camera.position.setLength(Math.max(4.1, 1.7 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect)));
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    let disposed = false;
    let visible = true;
    let interacting = false;
    let idleSince = 0;
    const clock = new THREE.Clock();

    new GLTFLoader().load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return;
        spin.add(gltf.scene);
        onReady?.();
      },
      undefined,
      (err) => console.error("Falha ao carregar o modelo 3D", err),
    );

    controls.addEventListener("start", () => { interacting = true; onInteract?.(); });
    controls.addEventListener("end", () => { interacting = false; idleSince = performance.now(); });
    const onKey = (e) => {
      if (e.key === "ArrowLeft") { spin.rotation.y -= 0.2; onInteract?.(); }
      else if (e.key === "ArrowRight") { spin.rotation.y += 0.2; onInteract?.(); }
    };
    canvas.addEventListener("keydown", onKey);

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);

    let sway = 0;
    renderer.setAnimationLoop(() => {
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!reduceMotion) {
        // flutua e balança de um lado para o outro; para quando a pessoa pega e volta depois de um tempo parado
        const idle = !interacting && performance.now() - idleSince > 1800;
        sway += ((idle ? 1 : 0) - sway) * 0.04;
        holder.position.y = Math.sin(t * 1.5) * 0.1;
        holder.rotation.z = Math.sin(t * 1.1) * 0.035;
        holder.rotation.y = Math.sin(t * 0.7) * 0.6 * sway;
      }
      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("keydown", onKey);
      controls.dispose();
      scene.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          Object.values(m).forEach((v) => v?.isTexture && v.dispose());
          m.dispose();
        });
      });
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [onReady, onInteract]);

  return <div ref={hostRef} className="oculos3d__canvas" />;
}
