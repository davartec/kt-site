"use client";

import { useEffect, useRef } from "react";
import type { BufferGeometry, Line, Vector3 } from "three";

const LANES = 9;
const SEGMENTS = 72;
const PULSES = 18;
const TRAIL = 28;
const FOV = 30;
const DISTANCE = 10;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

// Entrada: as linhas se desenham devagar e os pulsos acendem depois, aos poucos.
const INTRO_S = 2.6;
const PULSE_FADE_S = 1;

/**
 * Seu sistema ⇄ conector KT ⇄ provedor financeiro.
 * As chamadas entram pela esquerda, convergem no centro e saem em azul;
 * parte dos pulsos faz o caminho de volta, levando a resposta.
 */
export function FlowScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let dispose = () => {};

    import("three").then((THREE) => {
      if (cancelled) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // Sem WebGL: os rótulos abaixo da cena já contam o fluxo.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
      camera.position.z = DISTANCE;
      const group = new THREE.Group();
      scene.add(group);

      const halfH = Math.tan((FOV / 2) * (Math.PI / 180)) * DISTANCE;
      const inkLine = new THREE.LineBasicMaterial({ color: 0x5c5d63 });
      const blueLine = new THREE.LineBasicMaterial({ color: 0x8fa4ff });
      const ink = new THREE.Color(0xf6f4ef); // pulsos de entrada, sobre o Grafite
      const blue = new THREE.Color(0x8fa4ff);

      let lanes: { left: Vector3[]; right: Vector3[] }[] = [];
      let lines: { left: Line<BufferGeometry>; right: Line<BufferGeometry> }[] = [];

      const build = (halfW: number) => {
        for (const pair of lines) {
          group.remove(pair.left, pair.right);
          pair.left.geometry.dispose();
          pair.right.geometry.dispose();
        }
        lanes = [];
        lines = [];
        const reach = halfW * 1.35;
        for (let i = 0; i < LANES; i++) {
          const y = (i / (LANES - 1) - 0.5) * halfH * 1.7;
          const z = Math.sin(i * 2.4) * 1.8;
          const curve = (side: number) =>
            new THREE.CubicBezierCurve3(
              new THREE.Vector3(side * reach, y, z),
              new THREE.Vector3(side * reach * 0.45, y, z),
              new THREE.Vector3(side * reach * 0.45, 0, 0),
              new THREE.Vector3(0, 0, 0),
            ).getPoints(SEGMENTS);
          const left = curve(-1);
          const right = curve(1).reverse();
          const pair = {
            left: new THREE.Line(new THREE.BufferGeometry().setFromPoints(left), inkLine),
            right: new THREE.Line(new THREE.BufferGeometry().setFromPoints(right), blueLine),
          };
          group.add(pair.left, pair.right);
          lanes.push({ left, right });
          lines.push(pair);
        }
      };

      // Pulsos: uma cabeça e um rastro que some, tudo em um único Points.
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const sctx = sprite.getContext("2d");
      if (sctx) {
        sctx.fillStyle = "#fff";
        sctx.beginPath();
        sctx.arc(32, 32, 30, 0, Math.PI * 2);
        sctx.fill();
      }
      const count = PULSES * TRAIL;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 4);
      const dots = new THREE.BufferGeometry();
      dots.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      dots.setAttribute("color", new THREE.BufferAttribute(colors, 4));
      const dotMaterial = new THREE.PointsMaterial({
        size: 6,
        sizeAttenuation: false,
        map: new THREE.CanvasTexture(sprite),
        vertexColors: true,
        transparent: true,
        depthTest: false,
      });
      const points = new THREE.Points(dots, dotMaterial);
      points.frustumCulled = false;
      group.add(points);

      const pulses = Array.from({ length: PULSES }, (_, i) => ({
        from: (i * 5) % LANES,
        to: (i * 3 + 2) % LANES,
        t: (i * 0.173) % 1,
        speed: 0.06 + (i % 5) * 0.01,
        // Um em cada três faz o caminho de volta: a resposta do provedor.
        back: i % 3 === 2,
      }));

      const tmp = new THREE.Vector3();
      const sample = (pulse: (typeof pulses)[number], t: number) => {
        const half = t < 0.5;
        const path = half ? lanes[pulse.from].left : lanes[pulse.to].right;
        const u = (half ? t * 2 : (t - 0.5) * 2) * SEGMENTS;
        const index = Math.min(SEGMENTS - 1, Math.floor(u));
        return tmp.lerpVectors(path[index], path[index + 1], u - index);
      };

      let intro = reduce ? 1 : 0;
      let pulseIn = reduce ? 1 : 0;
      if (!reduce) host.style.opacity = "0";
      let visible = false;
      let raf = 0;
      let last = 0;
      const pointer = { x: 0, y: 0 };

      const render = (dt: number) => {
        if (visible && intro < 1) {
          intro = Math.min(1, intro + dt / INTRO_S);
          host.style.opacity = String(smooth(clamp01(intro / 0.4)));
        }
        if (intro >= 1 && pulseIn < 1) pulseIn = Math.min(1, pulseIn + dt / PULSE_FADE_S);
        // Os dois lados se sobrepõem: o direito começa antes de o esquerdo terminar.
        const leftIn = smooth(clamp01(intro / 0.62));
        const rightIn = smooth(clamp01((intro - 0.38) / 0.62));
        const glow = smooth(pulseIn);
        for (const pair of lines) {
          pair.left.geometry.setDrawRange(0, Math.ceil(leftIn * (SEGMENTS + 1)));
          pair.right.geometry.setDrawRange(0, Math.ceil(rightIn * (SEGMENTS + 1)));
        }

        for (let p = 0; p < PULSES; p++) {
          const pulse = pulses[p];
          pulse.t = (pulse.t + pulse.speed * dt) % 1;
          for (let s = 0; s < TRAIL; s++) {
            const time = pulse.t - s * 0.002;
            const t = pulse.back ? 1 - Math.max(0, time) : Math.max(0, time);
            const at = p * TRAIL + s;
            const shown = time >= 0;
            const point = sample(pulse, Math.min(0.9999, t));
            positions.set([point.x, point.y, point.z], at * 3);
            const color = t < 0.5 ? ink : blue;
            const alpha = shown ? glow * (s === 0 ? 1 : 0.5 * (1 - s / TRAIL)) : 0;
            colors.set([color.r, color.g, color.b, alpha], at * 4);
          }
        }
        dots.attributes.position.needsUpdate = true;
        dots.attributes.color.needsUpdate = true;

        // A cena gira de leve com o ponteiro e com a posição na tela.
        const box = host.getBoundingClientRect();
        const scroll = (box.top + box.height / 2) / window.innerHeight - 0.5;
        group.rotation.y += (pointer.x * 0.16 - group.rotation.y) * 0.06;
        group.rotation.x += (pointer.y * 0.1 + scroll * 0.35 - group.rotation.x) * 0.06;
        renderer.render(scene, camera);
      };

      const frame = (now: number) => {
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        render(dt);
        raf = requestAnimationFrame(frame);
      };

      const start = () => {
        if (reduce || raf) return;
        last = 0;
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        build(halfH * camera.aspect);
        if (reduce) render(0);
      };

      const onPointer = (event: PointerEvent) => {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / window.innerHeight - 0.5;
      };

      const resizer = new ResizeObserver(resize);
      resizer.observe(host);
      const watcher = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        },
        { threshold: 0.35 },
      );
      watcher.observe(host);
      if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });
      resize();

      dispose = () => {
        stop();
        resizer.disconnect();
        watcher.disconnect();
        window.removeEventListener("pointermove", onPointer);
        for (const pair of lines) {
          pair.left.geometry.dispose();
          pair.right.geometry.dispose();
        }
        dots.dispose();
        dotMaterial.map?.dispose();
        dotMaterial.dispose();
        inkLine.dispose();
        blueLine.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      dispose();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />;
}
