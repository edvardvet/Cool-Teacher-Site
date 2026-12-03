const references = {
  network: {
    title: "Seunghyuk Kim", url: "https://seunghyuk.com/?ref=siteinspire",
    observe: "На первом экране проследи линии от центра. Открой Portfolio и посмотри, как вместо схемы появляется режим просмотра работ.",
    parts: [
      ["Связи · Canvas 2D", "Полотно рисует линии от центра к настоящим ссылкам. Когда окно меняет размер, координаты считываются заново."],
      ["Выбор · JavaScript и requestAnimationFrame", "Луч выбранной ссылки набирает яркость, соседние связи приглушаются. Следующий клик прерывает текущий переход."],
      ["Раздел · HTML и CSS", "После сигнала открывается обычный якорь. Ссылка сохраняется в истории, а фокус переходит на заголовок раздела."]
    ],
    test: "Нажми «Работы», затем сразу «Обо мне». Должен открыться последний выбранный раздел. Проверь Tab и возврат кнопкой браузера.",
    request: "На первом экране моего портфолио [имена файлов] сделай навигацию в виде созвездия. В центре оставь светящуюся точку, вокруг расставь настоящие ссылки на [мои разделы].\n\nНа Canvas 2D рисуй линии от центра к их текущим координатам. При наведении или фокусе подсвети выбранную связь.\n\nПри нажатии проведи по ней свет от центра к ссылке за 380 мс, затем открой соответствующий раздел и переведи фокус на его заголовок.\n\nЕсли я нажму другую ссылку до конца, останови первый переход и открой только последний выбранный раздел.\n\nШаг проверки. Быстро выбери два разных раздела, затем вернись назад."
  },
  city: {
    title: "Daniel In", url: "https://www.danielyesung.com/?ref=onepagelove",
    observe: "Найди метку работы на карте или выбери её через Work. Посмотри, что видно до открытия подробностей и как из описания возвращаются на карту.",
    parts: [
      ["Пространство · Three.js", "Модели трёх районов стоят в сцене с ортографической камерой. Метки остаются обычными кнопками поверх полотна."],
      ["Маршрут и камера · GSAP Timeline", "Курьер едет через две точки улицы, камера одновременно приближает выбранный район. Старый маршрут останавливается при новом выборе."],
      ["Проект · HTML", "Описание появляется после прибытия. Его можно открыть другим способом через витрину, а общий обзор возвращает исходный кадр."]
    ],
    test: "Выбери «Оранжерея», а пока курьер движется, нажми «Радио 81». Камера и описание должны показать последний проект. Попробуй также «Весь город».",
    request: "В разделе [название] моего готового сайта сделай компактную изометрическую карту из трёх мест для [названия работ]. Построй свою сцену в Three.js с ортографической камерой.\n\nПоставь возле мест HTML-кнопки с названиями.\n\nПри выборе кнопки проведи персонажа через две точки улицы к проекту. Одновременно плавно приблизь камеру через GSAP Timeline, затем открой HTML-описание той же работы.\n\nПри новом выборе прерви старый маршрут с текущей позиции. Кнопка «Вся карта» возвращает обзор. Если 3D недоступно, оставь кнопки и описания.\n\nШаг проверки. Выбери две работы подряд до завершения поездки."
  },
  screen: {
    title: "Ilnaz Khasanshin", url: "https://ntch.design/?ref=onepagelove",
    observe: "Начни с приветствия. Посмотри, как центральный экран выделен, а соседние работы видны с краёв. Проследи, куда уходит старый экран при перелистывании.",
    parts: [
      ["Глубина · CSS perspective и transform", "У центрального экрана больше глубина и яркость. Боковые экраны отодвинуты и развёрнуты по оси Y."],
      ["Номер работы · JavaScript и Pointer Events", "Кнопки и горизонтальный свайп меняют один индекс. По нему пересчитываются места всех трёх экранов."],
      ["Строки экрана · CSS", "Полосы нарисованы повторяющимся градиентом, который коротко смещается после переключения."]
    ],
    test: "Дважды быстро нажми «Дальше» или смахни экран. Проверь, что кнопка «Открыть работу» откроет проект с центрального экрана.",
    request: "Добавь в мой раздел [название] витрину из трёх существующих работ [названия и обложки].\n\nПокажи главный экран крупно, два соседних оставь видимыми с краёв.\n\nЗа 620 мс сдвигай и разворачивай экраны через CSS perspective и translate3d при нажатии «Дальше» или «Назад» либо горизонтальном свайпе. Во время перехода кратко сдвинь полупрозрачные строки экрана через CSS, затем оставь текст читаемым.\n\nКнопка «Открыть работу» должна открывать именно текущий проект.\n\nШаг проверки. Нажми «Дальше» дважды подряд и открой центральную работу."
  },
  chess: {
    title: "Damián Panes", url: "https://www.dapan.es/en/?ref=onepagelove",
    observe: "Потяни доску мышью. Сравни общий вид с видом после выбора фигуры, например Socials или Rodar. Проследи, где появляется содержание.",
    parts: [
      ["Доска и фигуры · Three.js", "Цвет клеток и объём фигур рисуются в 3D. У каждой доступной фигуры есть HTML-кнопка с названием раздела."],
      ["Вращение · Pointer Events", "Горизонтальное перетаскивание меняет угол камеры. Фигуры и их подписи остаются на своих местах в мире."],
      ["Приближение · GSAP Timeline", "Выбранная клетка подсвечивается, камера переносит центр взгляда к фигуре, затем открывается превью раздела."]
    ],
    test: "Поверни доску, выбери «Проекты», затем другую фигуру. Проверь, что подписи, подсветка и открывающиеся разделы совпадают. Нажми «Вся доска».",
    request: "Сделай для моего портфолио объёмную шахматную доску как дополнительное меню к [разделы сайта]. Построй поле 8×8 и три собственные фигуры в Three.js.\n\nПеретаскивание по горизонтали вращает камеру вокруг доски. Для каждой фигуры добавь HTML-кнопку.\n\nПри выборе подсвети клетку, плавно приблизь камеру к фигуре с GSAP и покажи превью нужного раздела с рабочей ссылкой.\n\nКнопка «Вся доска» возвращает общий план.\n\nШаг проверки. Поверни доску, выбери две разные фигуры и сверь ссылки."
  }
};
const projects = [
  ["Атлас ветра", "Интерактивная карта для прогулок. Я собрала маршрут из коротких городских наблюдений и использовала стрелки ветра, чтобы показать, с какой стороны лучше начать путь."],
  ["Оранжерея", "Небольшая игра о растениях. Посетитель меняет свет и воду, затем сравнивает, как два вида реагируют на одно и то же условие."],
  ["Радио 81", "Архив городских звуков. Один экран показывает место записи, следующий даёт услышать фрагмент и сравнить его с другим районом."]
];
const boardContent = [
  ["Профиль", "Мои интересы и то, как я работаю с движением в интерфейсах.", "#about", "Обо мне"],
  ["Проекты", "Три района с работами. Каждый открывает отдельное описание проекта.", "#work", "В город проектов"],
  ["Связаться", "Для учебного проекта использую вымышленный адрес из домена example.com.", "mailto:mira@example.com", "mira@example.com"]
];
const $ = id => document.getElementById(id);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let projectRoute = 0;

for (const disclosure of document.querySelectorAll("[data-breakdown]")) {
  const item = references[disclosure.dataset.breakdown];
  disclosure.append($("breakdown-template").content.cloneNode(true));
  const reference = disclosure.querySelector(".reference");
  const link = document.createElement("a");
  link.textContent = item.title;
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener";
  reference.append("Референс. ", link, ". " + item.observe);
  for (const [title, explanation] of item.parts) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const text = document.createElement("dd");
    term.textContent = title;
    text.textContent = explanation;
    row.append(term, text);
    disclosure.querySelector("dl").append(row);
  }
  disclosure.querySelector(".effect-check").textContent = "Проверь на своём сайте. " + item.test;
  const field = disclosure.querySelector("textarea");
  field.value = item.request + "\n\nСохрани мои тексты, ссылки и общий стиль.\nПри уменьшенном движении открывай тот же раздел без перелёта.\nВерни изменённые и новые файлы целиком, укажи их имена и как запустить обновлённый сайт.";
  const feedback = disclosure.querySelector('[role="status"]');
  disclosure.querySelector(".copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      feedback.textContent = "Запрос скопирован.";
    } catch {
      field.focus();
      field.select();
      feedback.textContent = "Запрос выделен. Нажми Ctrl+C.";
    }
  });
}

function focusHeading(heading) {
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

function showProject(index, jump = false) {
  const story = $("project");
  const [title, description] = projects[index];
  $("project-title").textContent = title;
  $("project-description").textContent = description;
  story.hidden = false;
  focusHeading($("project-title"));
  if (jump) story.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "instant" : "smooth" });
}

function showBoard(index) {
  const [title, description, href, label] = boardContent[index];
  $("board-title").textContent = title;
  $("board-description").textContent = description;
  const link = $("board-link");
  link.href = href;
  link.textContent = label;
  $("board-detail").hidden = false;
  focusHeading($("board-title"));
  $("board-detail").scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "instant" : "smooth" });
}

function bindSpatial(host) {
  const city = host.dataset.spatial === "city";
  const places = [...host.querySelectorAll("[data-place]")];
  const status = host.querySelector(".spatial-status");
  let setup;
  let world;
  let selected = -1;
  function load() {
    setup ??= createSpatialWorld(host).then(result => {
      world = result;
      if (selected !== -1) world.go(selected, null, true);
    }).catch(() => {
      host.dataset.fallback = "true";
      status.textContent = "3D недоступно. Разделы открываются по кнопкам.";
    });
  }
  function select(index) {
    selected = index;
    const route = city ? ++projectRoute : null;
    places.forEach((place, order) => place.setAttribute("aria-pressed", String(order === index)));
    (city ? $("project") : $("board-detail")).hidden = true;
    const complete = () => {
      if (host.dataset.fallback !== "true") status.textContent = "";
      if (selected !== index || (city && route !== projectRoute)) return;
      if (index < 0) return;
      if (city) showProject(index, true);
      else showBoard(index);
    };
    if (world) {
      status.textContent = index < 0 ? "" : (city ? "Курьер в пути" : "К выбранной фигуре");
      world.go(index, complete);
    } else {
      load();
      complete();
    }
  }
  places.forEach((button, index) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => select(index));
  });
  const reset = host.querySelector(".view-reset");
  reset.addEventListener("click", () => select(-1));
  host.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const next = selected < 0 ? (event.key === "ArrowRight" ? 0 : places.length - 1)
      : (selected + (event.key === "ArrowRight" ? 1 : -1) + places.length) % places.length;
    places[next].focus({ preventScroll: true });
    select(next);
  });
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: "220px" });
  observer.observe(host);
}

const channelStage = $("channel-stage");
const channels = [...channelStage.querySelectorAll("[data-channel]")];
let currentChannel = 0;
let swipe;
let tuneTimer;
function tune(step) {
  currentChannel = (currentChannel + step + channels.length) % channels.length;
  channels.forEach((channel, index) => {
    const distance = (index - currentChannel + channels.length) % channels.length;
    channel.dataset.position = ["current", "next", "previous"][distance];
    channel.setAttribute("aria-hidden", String(distance !== 0));
  });
  $("channel-status").textContent = projects[currentChannel][0];
  channelStage.classList.remove("is-tuning");
  if (step && !reducedMotion.matches) {
    clearTimeout(tuneTimer);
    void channelStage.offsetWidth;
    channelStage.classList.add("is-tuning");
    tuneTimer = setTimeout(() => channelStage.classList.remove("is-tuning"), 340);
  }
}
$("channel-prev").addEventListener("click", () => tune(-1));
$("channel-next").addEventListener("click", () => tune(1));
$("channel-open").addEventListener("click", () => {
  projectRoute++;
  if (location.hash !== "#project") history.pushState(null, "", "#project");
  showProject(currentChannel, true);
});
channelStage.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  swipe = { x: event.clientX, y: event.clientY, id: event.pointerId };
  channelStage.setPointerCapture(event.pointerId);
});
channelStage.addEventListener("pointerup", event => {
  if (swipe?.id !== event.pointerId) return;
  const dx = event.clientX - swipe.x;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(event.clientY - swipe.y)) tune(dx < 0 ? 1 : -1);
  swipe = undefined;
});
channelStage.addEventListener("lostpointercapture", () => { swipe = undefined; });
tune(0);

function setupConstellation() {
  const host = $("constellation");
  const canvas = $("constellation-lines");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const links = [...host.querySelectorAll("[data-constellation]")];
  let width = 0, height = 0, reach = 0, pulse = 0;
  let points = [];
  let active;
  let hovered;
  let frame;
  let phase = "entrance";
  let startTime;

  function draw() {
    const cx = width / 2;
    const cy = height / 2;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.strokeStyle = "#bf9ad156";
    ctx.setLineDash([2, 5]);
    for (let ring = 1; ring <= 4; ring++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, ring * width * .10, ring * height * .086, -.32, 0, 2 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
    for (let index = 0; index < 64; index++) {
      const x = ((index * 127 + 9) % 797) / 797 * width;
      const y = ((index * index * 13 + 19) % 607) / 607 * height;
      ctx.fillStyle = index % 8 ? "#f8c7e553" : "#ffbc8f";
      ctx.beginPath();
      ctx.arc(x, y, index % 8 ? 1 : 1.65, 0, Math.PI * 2);
      ctx.fill();
    }
    points.forEach(([x, y], index) => {
      const highlighted = links[index] === (active || hovered);
      const length = active && !highlighted ? reach * (1 - pulse * .7) : reach;
      const endX = cx + (x - cx) * length;
      const endY = cy + (y - cy) * length;
      const bendX = (cx + endX) / 2 + (endY - cy) * .17;
      const bendY = (cy + endY) / 2 - (endX - cx) * .14;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(bendX, bendY, endX, endY);
      ctx.strokeStyle = highlighted ? "#ffc69b" : active ? "#b7779850" : "#db93baad";
      ctx.lineWidth = highlighted ? 2 : 1;
      ctx.stroke();
      const p = highlighted && phase === "choose" ? pulse : .71;
      const markerX = (1-p) ** 2 * cx + 2 * p * (1-p) * bendX + p * p * endX;
      const markerY = (1-p) ** 2 * cy + 2 * p * (1-p) * bendY + p * p * endY;
      if (highlighted && active) {
        const halo = ctx.createRadialGradient(markerX, markerY, 1, markerX, markerY, 34);
        halo.addColorStop(0, "#ffb78bb8");
        halo.addColorStop(1, "#ff946700");
        ctx.fillStyle = halo;
        ctx.fillRect(markerX - 34, markerY - 34, 68, 68);
      }
      ctx.beginPath();
      ctx.fillStyle = highlighted ? "#ffeed0" : "#ffc3ac";
      ctx.arc(markerX, markerY, highlighted ? 4 : 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function goTo(link) {
    const target = document.querySelector(link.hash);
    if (!target) return;
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    target.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "instant" : "smooth" });
    const heading = target.querySelector("h2");
    if (heading) focusHeading(heading);
  }

  function tick(time) {
    startTime ??= time;
    const progress = Math.min(1, (time - startTime) / (phase === "entrance" ? 800 : 380));
    if (phase === "entrance") reach = 1 - (1 - progress) ** 3;
    else pulse = progress;
    draw();
    if (progress < 1) frame = requestAnimationFrame(tick);
    else if (active) {
      const selected = active;
      active.classList.remove("is-active");
      active = undefined;
      goTo(selected);
      draw();
    }
  }
  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const origin = host.getBoundingClientRect();
    points = links.map(link => {
      const rect = link.getBoundingClientRect();
      return [rect.left - origin.left + rect.width / 2, rect.top - origin.top + rect.height / 2];
    });
    draw();
  }
  for (const link of links) {
    link.addEventListener("pointerenter", () => { hovered = link; draw(); });
    link.addEventListener("pointerleave", () => { hovered = undefined; draw(); });
    link.addEventListener("focus", () => { hovered = link; draw(); });
    link.addEventListener("blur", () => { hovered = undefined; draw(); });
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      cancelAnimationFrame(frame);
      active?.classList.remove("is-active");
      active = undefined;
      reach = 1;
      if (reducedMotion.matches) {
        goTo(link);
        draw();
        return;
      }
      active = link;
      link.classList.add("is-active");
      phase = "choose";
      startTime = undefined;
      pulse = 0;
      frame = requestAnimationFrame(tick);
    });
  }
  new ResizeObserver(resize).observe(host);
  if (reducedMotion.matches) reach = 1;
  else frame = requestAnimationFrame(tick);
}
setupConstellation();
for (const host of document.querySelectorAll("[data-spatial]")) bindSpatial(host);
