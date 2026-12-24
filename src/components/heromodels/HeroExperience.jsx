import { Suspense, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { gsap, prefersReducedMotion } from "../../lib/motion";
import { useInView } from "../../lib/useInView";
import { useTheme } from "../../lib/theme";
import { Modell } from "./Optimized-room";

const BASE_ROTATION = -Math.PI / 4;

// The room starts dark; the lights flicker on once the model has loaded.
const RoomLights = () => {
  const lights = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const all = lights.current.children;
    const full = Array.from(all, (light) => light.intensity);
    const level = { value: 0 };
    const apply = () => full.forEach((v, i) => (all[i].intensity = v * level.value));
    apply();

    const tl = gsap
      .timeline({ delay: 0.35, onUpdate: apply })
      .to(level, { value: 0.55, duration: 0.06, ease: "none" })
      .to(level, { value: 0.05, duration: 0.12, ease: "none" })
      .to(level, { value: 0.75, duration: 0.05, ease: "none", delay: 0.18 })
      .to(level, { value: 0.2, duration: 0.14, ease: "none" })
      .to(level, { value: 1, duration: 1.8, ease: "power2.out", delay: 0.1 });

    return () => {
      tl.kill();
      full.forEach((v, i) => (all[i].intensity = v));
    };
  }, []);

  return (
    <group ref={lights}>
      <ambientLight intensity={0.35} color="#3a2a70" />
      <spotLight position={[2, 5, 6]} angle={0.15} penumbra={0.2} intensity={100} color="white" />
      <spotLight position={[4, 5, 4]} angle={0.3} penumbra={0.5} intensity={40} color="#4cc9f0" />
      <spotLight position={[-3, 5, 5]} angle={0.4} penumbra={1} intensity={60} color="#9d4edd" />
      <rectAreaLight
        args={["#a259ff", 15, 3, 2]}
        position={[1, 3, 4]}
        rotation={[-Math.PI / 4, Math.PI / 4, 0]}
      />
      <pointLight position={[0, 1, 0]} intensity={12} color="#7209b7" />
      <pointLight position={[1, 2, -2]} intensity={10} color="#0d00a4" />
    </group>
  );
};

// The room leans toward the pointer and turns away as the hero scrolls off.
const Room = () => {
  const group = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const width = useThree((state) => state.viewport.width);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const move = (e) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((_, delta) => {
    if (prefersReducedMotion()) return;
    const ease = 1 - Math.exp(-4 * delta);
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const { rotation } = group.current;
    rotation.y += (BASE_ROTATION + pointer.current.x * 0.16 - scroll * 0.7 - rotation.y) * ease;
    rotation.x += (pointer.current.y * 0.06 + scroll * 0.25 - rotation.x) * ease;
  });

  // The model is about 11 units across at scale 1; shrink it to fit narrow canvases.
  const scale = Math.min(1.15, width / 11);

  return (
    <group ref={group} scale={scale} position={[0, -3.4 * scale, 0]} rotation={[0, BASE_ROTATION, 0]}>
      <Modell />
    </group>
  );
};

const HeroExperience = () => {
  const wrapper = useRef(null);
  const { inView } = useInView(wrapper);
  const isLight = useTheme() === "light";

  return (
    <div ref={wrapper} className="canvas-fill">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0, 15], fov: 45 }}
      >
        <Suspense fallback={null}>
          <RoomLights />
          {/* Daylight for the light theme; always mounted so toggling never recompiles shaders */}
          <ambientLight intensity={isLight ? 1.1 : 0} color="#ffffff" />
          <directionalLight position={[4, 6, 8]} intensity={isLight ? 1.6 : 0} color="#fff1dd" />
          <Room />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroExperience;
