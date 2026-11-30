"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Euler,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";

/**
 * Seven loose architectural volumes (the business's moving parts) drift apart,
 * then lock together into one composed building as the story progresses.
 * Driven by a scroll MotionValue; renders only while visible.
 */

type Block = { size: [number, number, number]; to: [number, number, number]; from: [number, number, number]; spin: [number, number, number] };

const BLOCKS: Block[] = [
  { size: [3.2, 0.4, 2], to: [0, -1.25, 0], from: [-3.6, -2.4, -1], spin: [0.4, 0.9, 0.2] },
  { size: [0.8, 2.4, 0.8], to: [-0.85, 0.15, 0], from: [-4.2, 1.6, 0.6], spin: [0.2, -0.6, 0.9] },
  { size: [0.7, 1.8, 0.7], to: [0.45, -0.15, -0.35], from: [3.8, 2.2, -1.2], spin: [-0.7, 0.3, 0.5] },
  { size: [1.7, 0.24, 0.55], to: [-0.15, 1.0, 0], from: [0.6, 3.1, 1.2], spin: [1.1, 0.2, -0.4] },
  { size: [0.62, 0.62, 0.62], to: [0.95, -0.74, 0.6], from: [4.3, -1.6, 1.4], spin: [0.5, 1.2, 0.3] },
  { size: [1.3, 0.14, 1.3], to: [-0.85, 1.42, 0], from: [-1.8, 3.0, -1.6], spin: [-0.9, 0.4, 0.8] },
  { size: [0.4, 1.05, 0.4], to: [1.25, -0.5, -0.65], from: [2.4, -3.0, -0.4], spin: [0.3, -1.0, 1.1] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export default function AssemblyScene({ progress, className = "" }: { progress: MotionValue<number>; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(46, 1, 0.1, 60);
    camera.position.set(4.5, 3.2, 10);
    camera.lookAt(0, 0, 0);

    scene.add(new AmbientLight(new Color("#eae5db"), 1.6));
    const sun = new DirectionalLight(new Color("#ffe9d6"), 2.4);
    sun.position.set(5, 8, 6);
    scene.add(sun);

    const group = new Group();
    scene.add(group);
    const material = new MeshStandardMaterial({ color: new Color("#eae5db"), roughness: 0.85, metalness: 0 });
    const accent = new MeshStandardMaterial({ color: new Color("#a66d4f"), roughness: 0.7 });
    const edgeMat = new LineBasicMaterial({ color: new Color("#a66d4f"), transparent: true, opacity: 0.8 });
    const geometries: (BoxGeometry | EdgesGeometry)[] = [];

    const items = BLOCKS.map((b, i) => {
      const geo = new BoxGeometry(...b.size);
      const edges = new EdgesGeometry(geo);
      geometries.push(geo, edges);
      const mesh = new Mesh(geo, i === 4 ? accent : material);
      mesh.add(new LineSegments(edges, edgeMat));
      group.add(mesh);
      return {
        mesh,
        from: new Vector3(...b.from),
        to: new Vector3(...b.to),
        qFrom: new Quaternion().setFromEuler(new Euler(...b.spin)),
        qTo: new Quaternion(),
        phase: i * 1.7,
      };
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // Narrow stages (phones) step back so the building stays clear of the labels on both sides
      camera.fov = camera.aspect < 1.1 ? 66 : 42;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tmp = new Vector3();
    const draw = (time: number) => {
      // Assemble between 30% and 75% of the story
      const t = smooth(clamp01((progress.get() - 0.3) / 0.45));
      const drift = reduced ? 0 : (1 - t) * 0.18;
      for (const it of items) {
        tmp.lerpVectors(it.from, it.to, t);
        tmp.y += Math.sin(time * 0.0008 + it.phase) * drift;
        it.mesh.position.copy(tmp);
        it.mesh.quaternion.slerpQuaternions(it.qFrom, it.qTo, t);
      }
      group.rotation.y = -0.5 + t * 0.9 + (reduced ? 0 : Math.sin(time * 0.0002) * 0.05);
      renderer.render(scene, camera);
    };

    let frame = 0;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    draw(0);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      geometries.forEach((g) => g.dispose());
      material.dispose();
      accent.dispose();
      edgeMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} className={className} />;
}
