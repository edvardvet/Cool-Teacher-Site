"use strict";

const effects = {
  lift: duration => `При наведении или фокусе карточка слегка приподнимается, а её тень усиливается. Когда указатель или фокус уходит, карточка возвращается на место. Длительность перехода: ${duration} мс.`,
  color: duration => `При наведении или фокусе кнопка плавно меняет цвет с синего на жёлтый. Нажатие закрепляет цвет, повторное нажатие возвращает исходный вид, когда указатель или фокус уходит. Длительность перехода: ${duration} мс.`,
  reveal: duration => `Когда блок впервые попадает в видимую область при прокрутке, он плавно появляется и немного поднимается. Повторно при прокрутке эффект не запускается. Длительность: ${duration} мс.`,
  expand: duration => `При нажатии «О викторине» панель плавно раскрывается. Повторное нажатие закрывает её. Длительность перехода: ${duration} мс.`
};

const tasks = {
  pages: {
    title: "Добавление страницы работы",
    fields: [["Работа и название страницы", "Космическая викторина"], ["Что разместить", "Название, скриншот, задачу, мой вклад и результат"], ["Откуда открыть", "С карточки «Космическая викторина» на главной"], ["Куда вернуться", "К разделу «Работы» на главной"]],
    prompt: ([work, content, from, back]) => `Добавь в моё портфолио отдельную HTML-страницу работы «${work}». Размести: ${content}.

Переход на страницу: ${from}. Ссылка «Все работы» возвращает сюда: ${back}.

Сохрани стиль и меню портфолио. Используй общий styles.css, app.js и относительные ссылки. Используй только мои материалы и сведения.`
  },
  animation: {
    title: "Описание анимации",
    fields: [["Где и для какого элемента", "Карточки работ на главной"], ["Зачем нужен эффект", "Чтобы было видно, что карточка открывается"], ["Что и когда меняется", effects.lift(300)]],
    prompt: ([where, why, behavior]) => `Добавь эффект для этого элемента: ${where}.

Цель: ${why}.

Правила: ${behavior}

Сохрани расположение элементов и работу ссылок. На телефоне основное действие должно работать без наведения. При системной настройке уменьшенного движения изменения должны происходить без анимации.`
  },
  custom: {
    title: "Свой эффект",
    fields: [
      ["Что изменить и где", "Фотографию на главной странице"],
      ["Когда начинается эффект", "Я нажимаю на фотографию"],
      ["Что происходит", "Фотография плавно увеличивается. При втором нажатии она возвращается к обычному размеру."]
    ],
    prompt: ([element, trigger, visuals]) => `Добавь анимацию в моё портфолио.

Что изменить и где: ${element}
Когда начинается эффект: ${trigger}
Что происходит: ${visuals}

Сделай эффект на HTML, CSS и JavaScript. Сохрани работу меню и ссылок.`
  },
  reference: {
    title: "Эффект из примера",
    fields: [
      ["Ссылка на пример", "https://www.dapan.es/en/?ref=onepagelove"],
      ["Где эффект и что нажать", "На главном экране нажми на одну из фигур"],
      ["Какое движение повторить", "По нажатию появляется содержимое выбранного элемента"],
      ["К чему применить на моём сайте", "К карточке работы «Викторина» в разделе «Работы»"]
    ],
    prompt: ([url, location, motion, element]) => `Повтори один эффект из примера в моём портфолио.

Ссылка на пример: ${url}
Где его найти и что сделать: ${location}
Какое движение повторить: ${motion}
К чему применить на моём сайте: ${element}

Перенеси только анимацию. Используй оформление и материалы моего портфолио. Если ссылка не открывается, ориентируйся на моё описание и запись экрана, если я её приложил.`
  },
  fix: {
    title: "Исправление после проверки",
    fields: [["Где и что я делаю", "На главной навожу мышь на карточку работы"], ["Что происходит", "Карточка перекрывает соседнюю"], ["Как должно работать", "Карточка поднимается чуть-чуть, соседняя остаётся видимой"]],
    prompt: ([action, problem, expected]) => `Исправь проблему в моём портфолио.

Где и что я делаю: ${action}.

Что происходит сейчас: ${problem}.

Как должно работать: ${expected}.

Сохрани работу ссылок. Покажи обновлённый сайт, чтобы я мог повторить проверку.`
  }
};

const find = id => document.getElementById(id);

function restartAnimation(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function setupSignals(canvas, animate = true) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const points = Array.from({length: 45}, (_, index) => ({
    x: (index % 9 + .5) / 9,
    y: (Math.floor(index / 9) + .6 + Math.sin(index * 3.7) * .25) / 5.3
  }));
  const pointer = {x: -1000, y: -1000};
  const wires = points.flatMap((_, index) => [
    ...(index % 9 < 8 ? [[index, index + 1]] : []),
    ...(index < 36 ? [[index, index + 9]] : []),
    ...(index < 36 && index % 9 < 8 ? [[index, index + 10]] : [])
  ]);
  let width = 0, height = 0, frame, visible = true, paused = false;

  function draw(time) {
    frame = undefined;
    context.clearRect(0, 0, width, height);
    const tick = reduced.matches || !animate ? 0 : time / 1000;
    const positions = points.map(({x, y}, index) => {
      const px = x * width, py = y * height;
      const distance = Math.hypot(px - pointer.x, py - pointer.y);
      const force = reduced.matches ? 0 : Math.max(0, 1 - distance / 125);
      return [px + (px - pointer.x) * force * .24, py + (py - pointer.y) * force * .24 + Math.sin(tick * 1.3 + index) * (reduced.matches || !animate ? 0 : 4)];
    });
    context.lineWidth = 1;
    wires.forEach(([a, b], index) => {
      const [x1, y1] = positions[a], [x2, y2] = positions[b];
      context.strokeStyle = animate
        ? (index % 5 === 0 ? "#ff935fa8" : "#ffc8a647")
        : (index % 5 === 0 ? "#ff825584" : "#6bebdc60");
      context.beginPath();
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.stroke();
      if (index % 7 === 0 && !reduced.matches) {
        const phase = (tick * (.26 + index % 3 * .08) + index * .173) % 1;
        context.fillStyle = index % 2 ? "#ff9259" : "#ffe1c0";
        context.beginPath();
        context.arc(x1 + (x2 - x1) * phase, y1 + (y2 - y1) * phase, 2.5, 0, Math.PI * 2);
        context.fill();
      }
    });
    positions.forEach(([x, y], index) => {
      context.fillStyle = index % 5 === 0 ? "#ff9259" : (animate ? "#ffd3b5" : "#86eee3");
      context.beginPath();
      context.arc(x, y, index % 5 === 0 ? 3.7 : 1.9, 0, Math.PI * 2);
      context.fill();
    });
    if (animate && visible && !reduced.matches && !paused) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    frame = undefined;
    if (visible) draw(performance.now());
  }
  new ResizeObserver(() => {
    ({width, height} = canvas.getBoundingClientRect());
    const scale = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    refresh();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  canvas.addEventListener("pointermove", event => {
    pointer.x = event.offsetX;
    pointer.y = event.offsetY;
  });
  canvas.addEventListener("pointerleave", () => { pointer.x = pointer.y = -1000; });
  const pause = animate ? find("pause-signals") : null;
  function syncMotion() {
    if (pause) pause.hidden = reduced.matches;
    refresh();
  }
  reduced.addEventListener("change", syncMotion);
  syncMotion();
  pause?.addEventListener("click", () => {
    paused = !paused;
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Запустить движение" : "Пауза";
    if (paused) cancelAnimationFrame(frame);
    else refresh();
  });
}

function setupLessonContents(contents) {
  const links = [...contents.querySelectorAll("a")];
  const steps = links.map(link => find(link.hash.slice(1)));
  const header = document.querySelector(".masthead");
  let queued = false;
  function highlight() {
    queued = false;
    const boundary = header.getBoundingClientRect().bottom + 105;
    const active = steps.findLastIndex(step => step.getBoundingClientRect().top <= boundary);
    links.forEach((link, index) => {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(highlight);
  }, {passive: true});
  window.addEventListener("resize", highlight);
  highlight();
}

function setupLab() {
  const effect = find("effect");
  const duration = find("duration");
  const stage = find("stage");
  const meter = find("effect-meter-fill");
  const expanded = find("expand-demo");
  const toggle = find("expand-toggle");
  const body = find("expand-body");
  const scrollWindow = find("scroll-window");
  const target = find("scroll-target");
  const scrollDemoButton = find("scroll-demo");
  const scrollSection = find("reveal-section");
  const description = find("effect-prompt");
  const sendEffect = find("send-effect");
  const inlinePrompt = find("motion-prompt");
  const customPrompt = find("custom-prompt");
  const referencePrompt = find("reference-prompt");
  const play = find("preview-effect");
  const templates = Object.fromEntries(["custom", "reference"].map(name => {
    const task = tasks[name];
    return [name, task.prompt(task.fields.map(([label]) => `[${label.toLowerCase()}]`))];
  }));
  const demos = {lift: find("lift-demo"), color: find("color-demo"), reveal: find("reveal-preview"), expand: expanded, custom: find("custom-demo"), reference: find("reference-demo")};
  let timer;
  let observer;
  let previousRules = "[Описание эффекта]";
  if (customPrompt) customPrompt.value = templates.custom;
  if (referencePrompt) referencePrompt.value = templates.reference;

  function setExpanded(open) {
    toggle.setAttribute("aria-expanded", String(open));
    body.setAttribute("aria-hidden", String(!open));
    body.inert = !open;
    expanded.classList.toggle("is-open", open);
  }

  function resetScrollDemo() {
    observer?.disconnect();
    scrollWindow.scrollTop = 0;
    target.classList.remove("is-visible");
    if (!("IntersectionObserver" in window)) return;
    scrollWindow.classList.add("is-observed");
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        target.classList.add("is-visible");
        observer.disconnect();
      }
    }, {root: scrollWindow, threshold: 0.35});
    observer.observe(target);
  }

  function syncDuration() {
    const ms = Number(duration.value);
    document.documentElement.style.setProperty("--demo-duration", `${ms}ms`);
    find("duration-value").value = `${ms} мс`;
    const rules = inlinePrompt && effect.value === "reveal"
      ? `При нажатии на кнопку блок появляется плавно и немного поднимается. Длительность эффекта: ${ms} мс.`
      : effects[effect.value](ms);
    if (description) description.textContent = rules;
    if (sendEffect) sendEffect.href = `prompts.html?task=animation&effect=${effect.value}&duration=${ms}`;
    if (inlinePrompt) {
      inlinePrompt.value = inlinePrompt.value.replace(previousRules, () => rules);
      fitPromptField(inlinePrompt);
      previousRules = rules;
    }
  }

  function syncEffect() {
    clearTimeout(timer);
    meter.classList.remove("is-playing");
    restartAnimation(stage, "is-switching");
    const template = templates[effect.value];
    for (const item of [find("duration-label"), duration, play, meter.parentElement]) item.hidden = Boolean(template);
    if (customPrompt) {
      find("custom-motion").hidden = effect.value !== "custom";
      find("reference-motion").hidden = effect.value !== "reference";
      find("preset-motion").hidden = Boolean(template);
    }
    for (const [name, demo] of Object.entries(demos)) {
      demo.hidden = name !== effect.value;
      demo.classList.remove("is-preview");
    }
    demos.color.setAttribute("aria-pressed", "false");
    setExpanded(false);
    const scrolling = effect.value === "reveal";
    if (scrollSection) scrollSection.hidden = !scrolling;
    if (scrollDemoButton) scrollDemoButton.hidden = !scrolling;
    if (scrolling && scrollWindow) resetScrollDemo();
    else observer?.disconnect();
    if (template) {
      if (description) description.textContent = template;
      if (sendEffect) sendEffect.href = `prompts.html?task=${effect.value}`;
    } else {
      syncDuration();
    }
  }

  effect.addEventListener("change", syncEffect);
  duration.addEventListener("input", syncDuration);
  toggle.addEventListener("click", () => setExpanded(toggle.getAttribute("aria-expanded") === "false"));
  demos.color.addEventListener("click", () => {
    demos.color.setAttribute("aria-pressed", String(demos.color.getAttribute("aria-pressed") === "false"));
  });
  scrollDemoButton?.addEventListener("click", () => {
    resetScrollDemo();
    scrollWindow.focus({preventScroll: true});
    scrollWindow.scrollIntoView({block: "center"});
  });
  play.addEventListener("click", () => {
    if (templates[effect.value]) return;
    restartAnimation(meter, "is-playing");
    const demo = demos[effect.value];
    clearTimeout(timer);
    if (demo === expanded) {
      setExpanded(toggle.getAttribute("aria-expanded") === "false");
      return;
    }
    if (demo === demos.color) demo.setAttribute("aria-pressed", "false");
    demo.classList.remove("is-preview");
    void stage.offsetWidth;
    demo.classList.add("is-preview");
    timer = setTimeout(() => demo.classList.remove("is-preview"), Number(duration.value) + 300);
  });
  syncEffect();
}

function setupStartPromptChoice(choice) {
  const options = document.querySelectorAll("[data-start-prompt]");
  function showChoice() {
    for (const option of options) option.hidden = option.dataset.startPrompt !== choice.value;
  }
  choice.addEventListener("change", showChoice);
  showChoice();
}

function setupAfficheProgramme(choice) {
  const programmes = document.querySelectorAll("[data-affiche-program]");
  function showProgramme() {
    for (const programme of programmes) {
      programme.hidden = programme.dataset.afficheProgram !== choice.value;
    }
  }
  choice.addEventListener("change", showProgramme);
  showProgramme();
}

function setupInlinePrompts() {
  for (const button of document.querySelectorAll("[data-copy]")) {
    const field = find(button.dataset.copy);
    const status = button.parentElement.querySelector("[role=status]");
    field.addEventListener("input", () => { status.textContent = ""; });
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(field.value);
      } catch {
        field.focus();
        field.select();
        if (!document.execCommand("copy")) {
          status.textContent = "Текст выделен. Нажми Ctrl+C или ⌘C.";
          return;
        }
        button.focus();
      }
      status.textContent = "Скопировано.";
    });
  }
}

function setupBuilder() {
  const form = find("prompt-form");
  const task = find("task");
  const fields = find("fields");
  const output = find("prompt-output");
  const status = find("copy-status");
  const query = new URLSearchParams(location.search);
  const draft = {};

  function inputs() {
    return [...fields.querySelectorAll("input, textarea")];
  }

  function renderPrompt() {
    const entry = tasks[task.value];
    draft[task.value] = inputs().map(input => input.value);
    output.textContent = entry.prompt(draft[task.value].map((value, index) => value.trim() || `[${entry.fields[index][0].toLowerCase()}]`));
    status.textContent = "";
  }

  function renderFields() {
    fields.replaceChildren();
    tasks[task.value].fields.forEach(([labelText], index) => {
      const wrap = document.createElement("div");
      wrap.className = "field";
      const label = document.createElement("label");
      const multiline = ["animation", "custom", "reference"].includes(task.value) && index === 2;
      const input = document.createElement(multiline ? "textarea" : "input");
      input.id = `prompt-field-${index}`;
      input.value = draft[task.value]?.[index] ?? "";
      label.htmlFor = input.id;
      label.textContent = labelText;
      wrap.append(label, input);
      fields.append(wrap);
    });
    renderPrompt();
  }

  const requestedTask = query.get("task");
  const requestedEffect = query.get("effect");
  if (Object.hasOwn(tasks, requestedTask)) task.value = requestedTask;
  if (task.value === "animation" && Object.hasOwn(effects, requestedEffect)) {
    const ms = Math.min(900, Math.max(100, Number(query.get("duration")) || 300));
    draft.animation = ["", "", effects[requestedEffect](ms)];
  }
  task.addEventListener("change", renderFields);
  fields.addEventListener("input", renderPrompt);
  form.addEventListener("reset", event => {
    event.preventDefault();
    delete draft[task.value];
    renderFields();
  });
  form.addEventListener("submit", event => event.preventDefault());
  find("load-example").addEventListener("click", () => {
    draft[task.value] = tasks[task.value].fields.map(field => field[1]);
    renderFields();
  });
  find("copy-prompt").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.textContent);
      status.textContent = "Запрос скопирован.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(output);
      output.focus();
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand("copy")) {
        selection.removeAllRanges();
        status.textContent = "Запрос скопирован.";
      } else {
        status.textContent = "Запрос выделен. Нажмите Ctrl+C или ⌘C.";
      }
    }
  });

  const dialog = find("presentation");
  const previous = find("prev-example");
  const next = find("next-example");
  const examples = Object.values(tasks);
  let index = 0;
  function showExample() {
    const entry = examples[index];
    find("presentation-title").textContent = entry.title;
    find("presentation-text").textContent = entry.prompt(entry.fields.map(field => field[1]));
    restartAnimation(find("presentation-text"), "is-switching");
    find("example-count").textContent = `${index + 1} из ${examples.length}`;
    previous.disabled = index === 0;
    next.disabled = index === examples.length - 1;
  }
  function changeExample(step) {
    index = Math.max(0, Math.min(examples.length - 1, index + step));
    showExample();
  }
  find("show-presentation").addEventListener("click", () => {
    index = Object.keys(tasks).indexOf(task.value);
    showExample();
    dialog.showModal();
  });
  find("close-presentation").addEventListener("click", () => dialog.close());
  previous.addEventListener("click", () => changeExample(-1));
  next.addEventListener("click", () => changeExample(1));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") changeExample(-1);
    if (event.key === "ArrowRight") changeExample(1);
  });
  renderFields();
}

if (find("signal-field")) setupSignals(find("signal-field"));
if (find("subject-field")) setupSignals(find("subject-field"), false);
if (find("lesson-contents")) setupLessonContents(find("lesson-contents").parentElement);
if (find("stage")) setupLab();
if (find("start-prompt-choice")) setupStartPromptChoice(find("start-prompt-choice"));
if (find("affiche-program-choice")) setupAfficheProgramme(find("affiche-program-choice"));
if (document.querySelector("[data-copy]")) setupInlinePrompts();
if (find("prompt-form")) setupBuilder();
