let spatialLibraries;

async function createSpatialWorld(host) {
  spatialLibraries ??= Promise.all([
    import("https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js"),
    import("https://cdn.jsdelivr.net/npm/gsap@3.15.1/index.js")
  ]);
  const [THREE, { gsap }] = await spatialLibraries;
  const city = host.dataset.spatial === "city";
  const canvas = host.querySelector("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw Error("WebGL2 unavailable");

  const renderer = new THREE.WebGLRenderer({ canvas, context });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 95);
  scene.add(new THREE.HemisphereLight("#ffede3", "#514570", 2.2));
  const light = new THREE.DirectionalLight("#fff1d2", 2.6);
  light.position.set(-5, 10, 4);
  scene.add(light);
  const rim = new THREE.DirectionalLight("#8d83fe", 1.2);
  rim.position.set(6, 3, -7);
  scene.add(rim);

  const materials = new Map();
  function mesh(geometry, color, x, y, z, parent = scene) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .78 }));
    const object = new THREE.Mesh(geometry, materials.get(color));
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  const box = (w, h, d, x, y, z, color, parent) => mesh(new THREE.BoxGeometry(w, h, d), color, x, y, z, parent);
  const tube = (top, bottom, height, x, y, z, color, parent) =>
    mesh(new THREE.CylinderGeometry(top, bottom, height, 16), color, x, y, z, parent);
  const ball = (size, x, y, z, color, parent) => mesh(new THREE.SphereGeometry(size, 16, 10), color, x, y, z, parent);
  const positions = city ? [[-3.55, .4], [.1, -2.35], [3.55, -.2]] : [[-2.5, -1.5], [2.5, -2.5], [.5, 2.5]];
  const heights = city ? [2.5, 2.2, 2.65] : [1.65, 1.95, 1.52];
  const markerButtons = [...host.querySelectorAll("[data-place]")];
  const highlights = [];
  let traveler;

  function tree(x, z, leafy) {
    tube(.045, .07, .42, x, .45, z, "#7f4550");
    const top = mesh(new THREE.IcosahedronGeometry(.27, 1), leafy, x, .8, z);
    top.scale.y = 1.35;
  }

  function buildCity() {
    box(11.25, .48, 8.45, 0, -.49, 0, "#54416d");
    box(11, .38, 8.2, 0, -.1, 0, "#df9a8f");
    box(10.6, .08, .92, 0, .14, 1.65, "#81537e");
    box(1.02, .08, 7.65, .05, .14, 0, "#81537e");
    for (let x = -4.85; x < 5; x += .57) box(.22, .015, .034, x, .188, 1.65, "#ffcead");
    for (let z = -3.4; z < 3.65; z += .58) box(.034, .015, .21, .05, .188, z, "#ffcead");
    for (const [x, z] of [[-4.9,3.3],[-3.8,3.3],[-2.8,3.25],[-1.8,3.25],[1.8,3.25],[2.65,3.3],[3.75,3.3],[4.8,3.25],[-4.8,-3.15],[-3.8,-3.15],[3.65,-3.2],[4.85,-3.2]]) {
      tree(x, z, x < 0 ? "#92599b" : "#547873");
    }

    positions.forEach(([x, z], index) => {
      const tone = ["#f1bb81", "#96bf9d", "#b992e9"][index];
      box(2.42, .24, 2.05, x, .22, z, tone);
      const marker = mesh(new THREE.TorusGeometry(.78, .025, 8, 36), "#fff0bc", x, .355, z);
      marker.rotation.x = -Math.PI / 2;
      marker.visible = false;
      highlights.push(marker);
    });

    const [westX, westZ] = positions[0];
    box(1.52, .9, 1.12, westX, .79, westZ, "#ca665a");
    box(1.63, .13, 1.22, westX, 1.28, westZ, "#fbc486");
    box(.72, .47, .7, westX - .15, 1.54, westZ - .12, "#d58568");
    for (const dx of [-.47, 0, .47]) box(.2, .28, .04, westX + dx, .92, westZ + .57, "#552f56");
    tube(.29, .33, .14, westX - .15, 1.82, westZ - .12, "#f7b76f");
    tube(.035, .036, .58, westX - .15, 2.14, westZ - .12, "#593754");
    box(.72, .08, .18, westX - .15, 2.37, westZ - .12, "#fff4b6").rotation.y = .6;

    const [greenX, greenZ] = positions[1];
    box(1.56, .48, 1.25, greenX, .57, greenZ, "#43857a");
    const dome = mesh(new THREE.SphereGeometry(.83, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), "#97c69e", greenX, .77, greenZ);
    dome.scale.set(1, .78, .79);
    for (const dx of [-.56, 0, .56]) box(.1, .38, .055, greenX + dx, .65, greenZ + .635, "#e5d6a5");
    tree(greenX + .91, greenZ + .67, "#60986d");

    const [eastX, eastZ] = positions[2];
    box(1.45, .54, 1.25, eastX, .61, eastZ, "#87539f");
    box(1.52, .12, 1.31, eastX, .94, eastZ, "#e5aaff");
    tube(.055, .23, 1.37, eastX, 1.63, eastZ, "#594173");
    for (const offset of [.21, .43, .66]) {
      const ring = mesh(new THREE.TorusGeometry(offset, .04, 8, 28), "#f8b9cf", eastX, 2.21, eastZ);
      ring.rotation.x = -Math.PI / 2;
    }
    ball(.13, eastX, 2.4, eastZ, "#ffd79d");

    traveler = new THREE.Group();
    box(.45, .18, .4, 0, .1, 0, "#3d3158", traveler);
    box(.34, .42, .27, 0, .32, 0, "#7cded3", traveler);
    box(.27, .14, .16, 0, .37, .19, "#28626a", traveler);
    ball(.18, 0, .61, 0, "#ffe4af", traveler);
    traveler.position.set(-1.6, .18, 1.65);
    scene.add(traveler);
  }

  function piece(x, z, index, color) {
    const shape = [[.38,0],[.43,.08],[.36,.18],[.24,.25],[.18,.54],[.26,.68],[.23,.8]];
    const geometry = new THREE.LatheGeometry(shape.map(([r,y]) => new THREE.Vector2(r, y)), 24);
    mesh(geometry, color, x, .21, z);
    if (index === 0) ball(.23, x, 1.16, z, color);
    else if (index === 1) {
      tube(.29, .25, .25, x, 1.11, z, color);
      for (const dx of [-.17,.17]) for (const dz of [-.17,.17]) box(.13,.21,.13,x+dx,1.32,z+dz,color);
    } else {
      const spire = ball(.245, x, 1.17, z, color);
      spire.scale.y = 1.45;
      ball(.075, x, 1.53, z, color);
    }
  }

  function buildBoard() {
    box(8.7, .66, 8.7, 0, -.36, 0, "#312643");
    box(8.3, .11, 8.3, 0, .04, 0, "#d98190");
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      box(.988, .13, .988, col - 3.5, .15, row - 3.5, (row + col) % 2 ? "#66537f" : "#ecc3af");
    }
    positions.forEach(([x, z], index) => {
      piece(x, z, index, ["#ff9379", "#8adec6", "#f7cc85"][index]);
      const focus = box(1, .02, 1, x, .224, z, "#ffc16f");
      focus.visible = false;
      highlights.push(focus);
    });
    for (const [x, z] of [[-3.5,-3.5],[-3.5,2.5],[1.5,-3.5],[3.5,3.5],[-1.5,3.5]]) piece(x, z, 0, "#a17aad");
  }

  if (city) buildCity();
  else buildBoard();
  const initialYaw = city ? .43 : .65;
  const view = { x: 0, z: 0, zoom: 1, yaw: initialYaw };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const projected = new THREE.Vector3();
  let timeline;
  let drag;

  function render() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const frame = (city ? 5.35 : 5.5) * Math.max(1, 1.3 / aspect) / view.zoom;
    camera.left = -frame * aspect;
    camera.right = frame * aspect;
    camera.top = frame;
    camera.bottom = -frame;
    camera.position.set(view.x + Math.sin(view.yaw) * 13, 11, view.z + Math.cos(view.yaw) * 13);
    camera.lookAt(view.x, .1, view.z);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    positions.forEach(([x, z], index) => {
      projected.set(x, heights[index], z).project(camera);
      const button = markerButtons[index];
      const side = button.offsetWidth / 2 + 5;
      button.style.left = Math.max(side, Math.min(width - side, (projected.x + 1) * width / 2)) + "px";
      button.style.top = Math.max(75, Math.min(height - 8, (1 - projected.y) * height / 2)) + "px";
    });
  }

  function resize() {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    render();
  }
  new ResizeObserver(resize).observe(host);
  host.classList.add("is-ready");
  resize();

  function go(index, onComplete, instant = false) {
    timeline?.kill();
    const [x,z] = positions[index] ?? [0,0];
    highlights.forEach((marker, order) => { marker.visible = order === index; });
    const cameraTarget = index < 0
      ? { x: 0, z: 0, zoom: 1, yaw: initialYaw }
      : { x: x * .87, z: z * .86, zoom: city ? 1.4 : 1.37, yaw: city ? initialYaw + x * .035 : view.yaw };
    const destination = { x: index < 0 ? -1.6 : x, z: index < 0 ? 1.65 : z + .92, y: .18 };
    if (instant || reduced.matches) {
      Object.assign(view, cameraTarget);
      if (traveler) Object.assign(traveler.position, destination);
      render();
      onComplete?.();
      return;
    }
    timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onUpdate: () => {
        if (traveler) traveler.position.y = .18 + .1 * Math.abs(Math.sin(timeline.time() * 29)) * Math.sin(timeline.progress() * Math.PI);
        render();
      },
      onComplete
    });
    if (traveler) {
      timeline.to(traveler.position, { x: destination.x, z: 1.65, duration: .55 }, 0)
        .to(traveler.position, { z: destination.z, duration: .48 }, .47);
    }
    timeline.to(view, { ...cameraTarget, duration: city ? .85 : .66 }, city ? .18 : 0);
  }

  if (!city) {
    canvas.addEventListener("pointerdown", event => {
      if (event.button !== 0 || reduced.matches || timeline?.isActive()) return;
      drag = { id: event.pointerId, x: event.clientX, yaw: view.yaw };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      if (drag?.id !== event.pointerId) return;
      view.yaw = drag.yaw - (event.clientX - drag.x) * .007;
      render();
    });
    canvas.addEventListener("lostpointercapture", () => { drag = undefined; });
  }
  return { go };
}
