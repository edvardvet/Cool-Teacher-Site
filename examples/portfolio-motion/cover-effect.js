export function registerPortfolioCover(THREE, gsap) {
  if (customElements.get("portfolio-cover")) return;

  const template = document.createElement("template");
  template.innerHTML = `
    <style>
      :host { display: block; font: 1rem/1.5 "Segoe UI", system-ui, sans-serif; }
      .stage {
        overflow: hidden;
        color: #201f1b;
        background: #ffe1cf;
        border-radius: .75rem;
      }
      canvas {
        display: block;
        inline-size: 100%;
        block-size: clamp(14rem, 49vw, 24rem);
      }
      canvas[hidden] { display: none; }
      .controls:not([hidden]) {
        display: flex;
        flex-wrap: wrap;
        gap: .55rem;
        padding: .75rem;
      }
      button {
        min-block-size: 2.75rem;
        padding: .5rem .85rem;
        color: #153bb7;
        background: #faf9f5;
        border: 1px solid currentColor;
        border-radius: .45rem;
        font: inherit;
        font-weight: 650;
        cursor: pointer;
      }
      button:first-child { color: white; background: #153bb7; border-color: #153bb7; }
      button:hover { text-decoration: underline; }
      button:focus-visible { outline: 2px solid #201f1b; outline-offset: 3px; }
      p { margin: 0; padding: 1rem; }
    </style>
    <section class="stage" aria-label="Анимированная 3D-обложка">
      <canvas aria-hidden="true"></canvas>
      <p role="status" hidden></p>
      <div class="controls" hidden>
        <button type="button" class="play">Запустить поворот</button>
        <button type="button" class="reset">Сбросить</button>
      </div>
    </section>
  `;

  class PortfolioCover extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      this.shadowRoot.replaceChildren(template.content.cloneNode(true));
      const canvas = this.shadowRoot.querySelector("canvas");
      const controls = this.shadowRoot.querySelector(".controls");
      const status = this.shadowRoot.querySelector('[role="status"]');
      const context = canvas.getContext("webgl2", { antialias: true, alpha: true });

      if (!context) {
        canvas.hidden = true;
        status.hidden = false;
        status.textContent = "3D-обложка недоступна на этом устройстве.";
        return;
      }

      const renderer = new THREE.WebGLRenderer({ canvas, context });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
      camera.position.z = 6.8;

      const geometry = new THREE.TorusKnotGeometry(1.04, .29, 128, 24);
      const material = new THREE.MeshStandardMaterial({
        color: "#234ad5",
        roughness: .27,
        metalness: .12
      });
      const sculpture = new THREE.Mesh(geometry, material);
      sculpture.rotation.set(.48, -.35, -.26);
      const light = new THREE.DirectionalLight("#fff1da", 3);
      light.position.set(-3, 5, 6);
      const rim = new THREE.DirectionalLight("#ff986b", 2);
      rim.position.set(3, -2, -3);
      scene.add(sculpture, light, rim, new THREE.HemisphereLight("#eef2ff", "#662a3c", 2));

      const render = () => renderer.render(scene, camera);
      const observer = new ResizeObserver(() => {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.position.z = 6.8 * Math.max(1, 1 / camera.aspect);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        render();
      });
      observer.observe(canvas);

      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
      const turn = gsap.timeline({ paused: true, onUpdate: render })
        .to(sculpture.rotation, { x: .79, y: 1.48, z: .28, duration: 1.2, ease: "power2.inOut" })
        .to(light.position, { x: 4, duration: 1.2, ease: "power2.inOut" }, "<");

      controls.hidden = false;
      this.shadowRoot.querySelector(".play").addEventListener("click", () => {
        if (reducedMotion.matches) turn.pause().progress(1);
        else turn.restart();
      });
      this.shadowRoot.querySelector(".reset").addEventListener("click", () => {
        turn.pause(0);
        render();
      });

      this.disposeCover = () => {
        observer.disconnect();
        turn.kill();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    }

    disconnectedCallback() {
      this.disposeCover?.();
    }
  }

  customElements.define("portfolio-cover", PortfolioCover);
}
