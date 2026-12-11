import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./style.css";

export default function App() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080b1c");

    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 3, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#8899ff", 2));

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 32, 32),
      new THREE.MeshBasicMaterial({ color: "#fff0c9" })
    );
    moon.position.set(3, 4, -5);
    scene.add(moon);

    const gate = new THREE.Group();
    const red = new THREE.MeshStandardMaterial({ color: "#b52e45" });

    for (const x of [-1.5, 1.5]) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 3, 0.25),
        red
      );
      pillar.position.set(x, 1.5, 0);
      gate.add(pillar);
    }

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(4, 0.3, 0.5),
      red
    );
    top.position.y = 3;
    gate.add(top);
    scene.add(gate);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: "#171a35" })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.1;
    scene.add(ground);

    let frame = 0;
    let animationId = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      gate.rotation.y = Math.sin(frame * 0.005) * 0.04;
      frame++;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <main>
      <h1>MOONLIT PATH</h1>
      <p>A journey beneath the moon.</p>
      <div className="scene" ref={mountRef} />
    </main>
  );
}
